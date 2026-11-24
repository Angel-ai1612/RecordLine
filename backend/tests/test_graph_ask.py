from __future__ import annotations

import uuid

from app import main
from app.database import SessionLocal, init_db
from app.models import Document, Fact, Passage, Relationship, RelationshipEvidence, Workspace
from app.schemas import AskRequest


def _document(workspace_id: str, suffix: str, label: str) -> tuple[Document, Passage]:
    document = Document(
        id=f"doc-{label}-{suffix}",
        workspace_id=workspace_id,
        filename=f"{label}.pdf",
        stored_path=f"{label}.pdf",
        sha256=(label[0] * 64),
        file_type="pdf",
        status="ready",
    )
    passage = Passage(
        id=f"pas-{label}-{suffix}",
        document_id=document.id,
        ordinal=1,
        text=f"Evidence from {label}.",
    )
    return document, passage


def _relationship(
    workspace_id: str,
    suffix: str,
    label: str,
    left: Document,
    right: Document,
    score: float,
    status: str,
) -> Relationship:
    return Relationship(
        id=f"rel-{label}-{suffix}",
        workspace_id=workspace_id,
        source_doc_id=left.id,
        target_doc_id=right.id,
        type="related",
        score=score,
        entity_overlap=score,
        semantic_similarity=score,
        explicit_reference=0.0,
        temporal_context=0.0,
        review_status=status,
    )


def test_graph_question_returns_best_non_rejected_workspace_pair_without_gemini(monkeypatch):
    init_db()
    suffix = uuid.uuid4().hex[:10]
    left_workspace = f"ws-graph-left-{suffix}"
    right_workspace = f"ws-graph-right-{suffix}"
    left_a, left_a_passage = _document(left_workspace, suffix, "left-a")
    left_a.filename = "report[2].pdf"
    left_b, left_b_passage = _document(left_workspace, suffix, "left-b")
    left_c, left_c_passage = _document(left_workspace, suffix, "left-c")
    right_a, right_a_passage = _document(right_workspace, suffix, "right-a")
    right_b, right_b_passage = _document(right_workspace, suffix, "right-b")
    rejected = _relationship(
        left_workspace, suffix, "rejected", left_a, left_c, 0.990, "rejected"
    )
    selected = _relationship(
        left_workspace, suffix, "selected", left_a, left_b, 0.8754, "confirmed"
    )
    other_workspace = _relationship(
        right_workspace, suffix, "other", right_a, right_b, 0.999, "confirmed"
    )
    with SessionLocal() as db:
        db.add_all(
            [
                Workspace(id=left_workspace, name=f"Graph left {suffix}"),
                Workspace(id=right_workspace, name=f"Graph right {suffix}"),
            ]
        )
        db.flush()
        db.add_all(
            [
                left_a,
                left_b,
                left_c,
                right_a,
                right_b,
                left_a_passage,
                left_b_passage,
                left_c_passage,
                right_a_passage,
                right_b_passage,
            ]
        )
        db.flush()
        db.add_all([rejected, selected, other_workspace])
        db.flush()
        db.add_all(
            [
                RelationshipEvidence(
                    relationship_id=rejected.id, passage_id=left_c_passage.id, role="target"
                ),
                RelationshipEvidence(
                    relationship_id=selected.id, passage_id=left_a_passage.id, role="source"
                ),
                RelationshipEvidence(
                    relationship_id=selected.id, passage_id=left_b_passage.id, role="target"
                ),
                RelationshipEvidence(
                    relationship_id=other_workspace.id,
                    passage_id=right_a_passage.id,
                    role="source",
                ),
                Fact(
                    id=f"fact-budget-a-{suffix}",
                    workspace_id=left_workspace,
                    document_id=left_a.id,
                    passage_id=left_a_passage.id,
                    field="project_budget",
                    raw_value="INR 10,000",
                    normalized_value="10000",
                    unit="INR",
                    status="stated",
                ),
                Fact(
                    id=f"fact-budget-b-{suffix}",
                    workspace_id=left_workspace,
                    document_id=left_b.id,
                    passage_id=left_b_passage.id,
                    field="project_budget",
                    raw_value="INR 12,000",
                    normalized_value="12000",
                    unit="INR",
                    status="stated",
                ),
            ]
        )
        db.commit()

        monkeypatch.setattr(
            main,
            "answer_with_gemini",
            lambda *_args, **_kwargs: (_ for _ in ()).throw(AssertionError("Gemini called")),
        )
        answers = [
            main.ask(
                left_workspace,
                AskRequest(question=question),
                db,
            )
            for question in (
                "which file is closely related in graph",
                "which file is closely related in graph page",
            )
        ]
        budget_answer = main.ask(
            left_workspace,
            AskRequest(question="What budget do the most related documents in graph have?"),
            db,
        )

    for answer in answers:
        assert "report(2).pdf" in answer.text
        assert "report[2].pdf" not in answer.text
        assert "left-b.pdf" in answer.text
        assert "0.875" in answer.text
        assert "left-c.pdf" not in answer.text
        assert "right-a.pdf" not in answer.text
        assert [(item.passage_id, item.document_id) for item in answer.citations] == [
            (left_a_passage.id, left_a.id),
            (left_b_passage.id, left_b.id),
        ]
    assert "INR 10,000" in budget_answer.text
    assert "INR 12,000" in budget_answer.text
    assert "closest non-rejected relationship" not in budget_answer.text
    assert "report(2).pdf" in budget_answer.text


def test_graph_question_without_relationship_is_honest_and_does_not_call_gemini(monkeypatch):
    init_db()
    suffix = uuid.uuid4().hex[:10]
    workspace_id = f"ws-graph-empty-{suffix}"
    with SessionLocal() as db:
        db.add(Workspace(id=workspace_id, name=f"Graph empty {suffix}"))
        db.commit()
        monkeypatch.setattr(
            main,
            "answer_with_gemini",
            lambda *_args, **_kwargs: (_ for _ in ()).throw(AssertionError("Gemini called")),
        )
        answer = main.ask(
            workspace_id,
            AskRequest(question="which file is closely related in graph"),
            db,
        )

    assert answer.citations == []
    assert "No non-rejected document relationship" in answer.text


def test_graph_question_requires_evidence_from_both_relationship_documents(monkeypatch):
    init_db()
    suffix = uuid.uuid4().hex[:10]
    workspace_id = f"ws-graph-one-sided-{suffix}"
    left, left_passage = _document(workspace_id, suffix, "one-sided-left")
    right, right_passage = _document(workspace_id, suffix, "one-sided-right")
    relationship = _relationship(
        workspace_id, suffix, "one-sided", left, right, 0.91, "confirmed"
    )
    with SessionLocal() as db:
        db.add(Workspace(id=workspace_id, name=f"Graph one-sided {suffix}"))
        db.flush()
        db.add_all([left, right, left_passage, right_passage])
        db.flush()
        db.add(relationship)
        db.flush()
        db.add(
            RelationshipEvidence(
                relationship_id=relationship.id,
                passage_id=left_passage.id,
                role="source",
            )
        )
        db.commit()
        monkeypatch.setattr(
            main,
            "answer_with_gemini",
            lambda *_args, **_kwargs: (_ for _ in ()).throw(AssertionError("Gemini called")),
        )
        answer = main.ask(
            workspace_id,
            AskRequest(question="which file is closely related in graph"),
            db,
        )

    assert answer.citations == []
    assert "evidence from both files" in answer.text
