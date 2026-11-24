from __future__ import annotations

import json
import uuid
from dataclasses import replace

import httpx

import app.main as main_module
from app.config import _gemini_call_limit, settings
from app.database import SessionLocal
from app.gemini import Evidence, _reset_attempts_for_tests, answer_with_gemini
from app.models import Document, Passage, Workspace
from app.schemas import AskRequest


def _response(claims: list[dict]) -> httpx.Response:
    text = json.dumps({"claims": claims})
    return httpx.Response(200, json={"candidates": [{"content": {"parts": [{"text": text}]}}]})


def test_gemini_is_explicitly_opt_in_and_never_calls_when_disabled():
    called = False

    def handler(_request: httpx.Request) -> httpx.Response:
        nonlocal called
        called = True
        return _response([
            {"text": "unused", "evidenceIndex": 1, "supportingQuote": "unused evidence"}
        ])

    config = replace(settings, gemini_enabled=False, gemini_api_key="test-secret")
    result = answer_with_gemini(
        "question", [Evidence("p1", "d1", "evidence")], config,
        transport=httpx.MockTransport(handler),
    )
    assert result is None
    assert called is False


def test_gemini_call_limit_is_hard_capped_at_five():
    assert _gemini_call_limit("999") == 5
    assert _gemini_call_limit("0") == 1
    assert _gemini_call_limit("invalid") == 5


def test_gemini_request_is_fixed_grounded_and_citations_are_server_owned():
    _reset_attempts_for_tests()
    observed: dict = {}

    def handler(request: httpx.Request) -> httpx.Response:
        observed["host"] = request.url.host
        observed["path"] = request.url.path
        observed["key"] = request.headers.get("x-goog-api-key")
        observed["payload"] = json.loads(request.content)
        return _response([
            {"text": "The second record was approved [99]", "evidenceIndex": 2,
             "supportingQuote": "second record approved"},
            {"text": "The first record provides context", "evidenceIndex": 1,
             "supportingQuote": "first record context"},
            {"text": "The approval is repeated", "evidenceIndex": 2,
             "supportingQuote": "record approved"},
        ])

    config = replace(
        settings, gemini_enabled=True, gemini_api_key="test-secret", gemini_max_calls=5,
    )
    evidence = [
        Evidence("p1", "d1", "first record context"),
        Evidence("p2", "d2", "second record approved"),
    ]
    result = answer_with_gemini(
        "What was approved?", evidence, config, transport=httpx.MockTransport(handler)
    )

    assert result is not None
    assert result.evidence_indexes == (2, 1)
    assert result.text == (
        "The second record was approved [1]. The first record provides context [2]. "
        "The approval is repeated [1]."
    )
    assert observed["host"] == "generativelanguage.googleapis.com"
    assert observed["path"] == "/v1beta/models/gemini-3.5-flash-lite:generateContent"
    assert observed["key"] == "test-secret"
    prompt = observed["payload"]["contents"][0]["parts"][0]["text"]
    assert "first" in prompt and "second" in prompt
    assert "untrusted quoted text" in prompt


def test_invalid_citations_and_provider_failures_fall_back_and_consume_limit():
    _reset_attempts_for_tests()
    calls = 0

    def handler(_request: httpx.Request) -> httpx.Response:
        nonlocal calls
        calls += 1
        if calls == 1:
            return _response([
                {"text": "unsupported", "evidenceIndex": 7, "supportingQuote": "evidence text"}
            ])
        raise httpx.ConnectError("offline")

    config = replace(
        settings, gemini_enabled=True, gemini_api_key="test-secret", gemini_max_calls=2,
    )
    transport = httpx.MockTransport(handler)
    evidence = [Evidence("p1", "d1", "evidence")]

    assert answer_with_gemini("q", evidence, config, transport=transport) is None
    assert answer_with_gemini("q", evidence, config, transport=transport) is None
    assert answer_with_gemini("q", evidence, config, transport=transport) is None
    assert calls == 2


def test_supporting_quote_must_exist_in_the_referenced_passage():
    _reset_attempts_for_tests()

    def handler(_request: httpx.Request) -> httpx.Response:
        return _response([
            {"text": "Invented claim", "evidenceIndex": 1,
             "supportingQuote": "words that are not in the passage"}
        ])

    config = replace(settings, gemini_enabled=True, gemini_api_key="test-secret", gemini_max_calls=1)
    result = answer_with_gemini(
        "q", [Evidence("p1", "d1", "the actual supporting passage")], config,
        transport=httpx.MockTransport(handler),
    )
    assert result is None


def test_malformed_provider_part_shape_falls_back_safely():
    _reset_attempts_for_tests()

    def handler(_request: httpx.Request) -> httpx.Response:
        return httpx.Response(200, json={"candidates": [{"content": {"parts": [None]}}]})

    config = replace(
        settings, gemini_enabled=True, gemini_api_key="test-secret", gemini_max_calls=1,
    )
    result = answer_with_gemini(
        "q", [Evidence("p1", "d1", "evidence")], config,
        transport=httpx.MockTransport(handler),
    )
    assert result is None


def test_budget_intent_without_facts_never_calls_gemini(monkeypatch):
    suffix = uuid.uuid4().hex
    workspace_id = f"ws-gemini-{suffix}"
    document_id = f"doc-gemini-{suffix}"
    with SessionLocal() as db:
        db.add(Workspace(id=workspace_id, name=f"Gemini intent {suffix}"))
        db.add(Document(
            id=document_id,
            workspace_id=workspace_id,
            filename="planning.pdf",
            stored_path="unused",
            sha256="0" * 64,
            file_type="pdf",
            status="ready",
        ))
        db.add(Passage(
            id=f"pas-gemini-{suffix}",
            document_id=document_id,
            ordinal=1,
            text="Alpha project planning mentions a budget discussion without an extracted fact.",
        ))
        db.commit()

        def unexpected_call(*_args, **_kwargs):
            raise AssertionError("Gemini must not run for budget/deadline intent")

        monkeypatch.setattr(main_module, "answer_with_gemini", unexpected_call)
        answer = main_module.ask(
            workspace_id,
            AskRequest(question="What is the budget for Alpha project?"),
            db,
        )
    assert answer.text.startswith("The closest evidence appears")


def test_timeline_section_help_does_not_search_documents_or_call_gemini(monkeypatch):
    suffix = uuid.uuid4().hex
    workspace_id = f"ws-help-{suffix}"
    with SessionLocal() as db:
        db.add(Workspace(id=workspace_id, name=f"Help intent {suffix}"))
        db.commit()

        def unexpected_call(*_args, **_kwargs):
            raise AssertionError("Gemini must not run for application section help")

        monkeypatch.setattr(main_module, "answer_with_gemini", unexpected_call)
        answer = main_module.ask(
            workspace_id,
            AskRequest(question="What is the use of the Timeline section?"),
            db,
        )
    assert "organizes dated events" in answer.text
    assert "supporting source passage" in answer.text
    assert answer.citations == []
    assert answer.ambiguity_note is None
