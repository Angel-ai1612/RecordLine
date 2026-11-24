import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { pathToFileURL } from "node:url";
import { FileBlob, PresentationFile } from "@oai/artifact-tool";

const SKILL_DIR = "C:/Users/MD Abdul Rahman/.codex/plugins/cache/openai-primary-runtime/presentations/26.1116.12020/skills/presentations";
const workspaceDir = "C:/Users/MD Abdul Rahman/Downloads/doctrace2";
const source = "C:/Users/MD Abdul Rahman/Downloads/MINI PROJECTS  REVIEW  TEMPLATE AI&ML.pptx";
const buildDir = path.join(workspaceDir, ".presentation-build", "recordline-review");
const renderDir = path.join(buildDir, "rendered");
const FINAL_PPTX = path.join(buildDir, "validated", "RECORDLINE_Mini_Project_Review_Clickable_Sources.pptx");
const OUTPUT_PPTX = path.join(workspaceDir, "output", "RECORDLINE_Mini_Project_Review_Clickable_Sources.pptx");
const RUNTIME_PYTHON = "C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1116-1220-0_26.1116.1220.0_x64__3k8sg7r9htsxt/dependencies/python/python.exe";

const ORANGE = "#C86F00";
const DARK = "#2F241C";
const MUTED = "#66584B";
const LIGHT = "#FFF4E5";
const PALE = "#FFF9F2";
const GREEN = "#1F6F5F";
const RED = "#A64032";
const FONT = "Times New Roman";

const screenshots = {
  documents: path.join(workspaceDir, "docs", "Images", "figure-7-3-document-upload-management.png"),
  graph: path.join(workspaceDir, "docs", "Images", "figure-7-5-interactive-document-relationship-graph.png"),
  ask: path.join(workspaceDir, "docs", "Images", "figure-7-8-evidence-based-question-answering.png"),
};

const { makeNativeBulletParagraphs, finalizePresentation } = await import(pathToFileURL(
  path.join(SKILL_DIR, "container_tools", "artifact_tool_utils.mjs"),
).href);

function textBox(slide, text, position, options = {}) {
  const box = slide.shapes.add({
    geometry: "textbox",
    position,
    fill: "none",
    line: { style: "solid", fill: "none", width: 0 },
  });
  box.text = text;
  box.text.style = {
    typeface: FONT,
    fontSize: options.fontSize ?? "18pt",
    color: options.color ?? DARK,
    bold: options.bold ?? false,
    alignment: options.alignment ?? "left",
    verticalAlignment: options.verticalAlignment ?? "top",
    autoFit: "shrinkText",
  };
  return box;
}

function linkBox(slide, label, uri, position, options = {}) {
  const box = slide.shapes.add({
    geometry: "textbox",
    name: `Link: ${label}`,
    position,
    fill: "none",
    line: { style: "solid", fill: "none", width: 0 },
    hyperlink: { uri, isExternal: true },
  });
  box.text = label;
  box.text.style = {
    typeface: FONT,
    fontSize: options.fontSize ?? "11pt",
    color: options.color ?? "#0563C1",
    underline: "sng",
    bold: options.bold ?? false,
    alignment: options.alignment ?? "left",
    verticalAlignment: "middle",
    autoFit: "shrinkText",
    insets: 0,
  };
  return box;
}

function bulletBox(slide, items, position, options = {}) {
  const box = slide.shapes.add({
    geometry: "textbox",
    position,
    fill: "none",
    line: { style: "solid", fill: "none", width: 0 },
  });
  box.text = makeNativeBulletParagraphs(items, {
    marginLeftPoints: options.marginLeftPoints ?? 20,
    hangingPoints: options.hangingPoints ?? 9,
    spaceAfterPoints: options.spaceAfterPoints ?? 9,
  });
  box.text.style = {
    typeface: FONT,
    fontSize: options.fontSize ?? "18pt",
    color: options.color ?? DARK,
    autoFit: "shrinkText",
  };
  return box;
}

function label(slide, text, position, fill = LIGHT, color = DARK, fontSize = "15pt") {
  const shape = slide.shapes.add({
    geometry: "roundRect",
    position,
    fill,
    line: { style: "solid", fill: ORANGE, width: 1.4 },
    borderRadius: "rounded-lg",
  });
  shape.text = text;
  shape.text.style = {
    typeface: FONT,
    fontSize,
    color,
    bold: true,
    alignment: "center",
    verticalAlignment: "middle",
    autoFit: "shrinkText",
  };
  return shape;
}

function arrow(slide, from, to, fromSide = "right", toSide = "left", kind = "elbow") {
  return slide.shapes.connect(from, to, {
    kind,
    fromSide,
    toSide,
    line: { style: "solid", fill: ORANGE, width: 1.8 },
    tail: { type: "arrow", width: "med", length: "med" },
  });
}

function addTable(slide, values, position, columnWidths, options = {}) {
  const table = slide.tables.add({
    rows: values.length,
    columns: values[0].length,
    left: position.left,
    top: position.top,
    width: position.width,
    height: position.height,
    values,
    columnWidths,
  });
  table.borders.assign({ style: "solid", fill: "#CFAF89", width: 1 });
  table.cells.block({ row: 0, column: 0, rowCount: 1, columnCount: values[0].length }).assign({
    fill: ORANGE,
    textStyle: { typeface: FONT, fontSize: options.headerSize ?? 18, color: "#FFFFFF", bold: true },
    margins: { left: 6, right: 6, top: 4, bottom: 4 },
    anchor: "middle",
  });
  if (values.length > 1) {
    table.cells.block({ row: 1, column: 0, rowCount: values.length - 1, columnCount: values[0].length }).assign({
      fill: PALE,
      textStyle: { typeface: FONT, fontSize: options.bodySize ?? 16, color: DARK },
      margins: { left: 6, right: 6, top: 4, bottom: 4 },
      anchor: "middle",
    });
  }
  return table;
}

function note(slide, lines) {
  slide.speakerNotes.text = lines.join("\n");
}

async function main() {
  await fs.mkdir(buildDir, { recursive: true });
  await fs.mkdir(renderDir, { recursive: true });
  await fs.mkdir(path.dirname(FINAL_PPTX), { recursive: true });

  const presentation = await PresentationFile.importPptx(await FileBlob.load(source));
  const screenshotBytes = {
    documents: await fs.readFile(screenshots.documents),
    graph: await fs.readFile(screenshots.graph),
    ask: await fs.readFile(screenshots.ask),
  };
  const inspected = await presentation.inspect({
    select: "$.slides[*]",
    include: ["id", "index", "title", "elements.id", "elements.kind", "elements.name", "elements.text"],
  });
  const records = inspected.records;

  const setTitle = (index, value) => {
    const rec = records[index];
    const target = rec.elements.find((e) => e.kind === "textbox" && /^Title/.test(e.name ?? ""));
    if (!target) throw new Error(`No title shape on slide ${index + 1}`);
    presentation.resolve(target.id).text = value;
  };

  const slide = (number) => presentation.slides.getItem(number - 1);

  // 1. Cover
  const cover = slide(1);
  presentation.resolve("sh/7qp4be9c").text = "RECORDLINE";
  presentation.resolve("sh/7qp4be9c").text.style = { typeface: FONT, fontSize: "30pt", color: "#0070C0", bold: true, alignment: "center" };
  textBox(cover, "Evidence-First Document Intelligence Workbench", { left: 160, top: 294, width: 640, height: 42 }, { fontSize: "17pt", bold: true, color: ORANGE, alignment: "center", verticalAlignment: "middle" });
  presentation.resolve("sh/zadcv2p8").text = "Under the Guidance of\n[Faculty Guide Name]\nAssistant Professor, AI&ML Dept";
  note(cover, ["Project title and team details use the supplied academic template.", "Replace [Faculty Guide Name] before submission."]);

  // 2. Contents
  setTitle(1, "Table of Contents");
  const contents = records[1].elements.find((e) => e.name === "Content Placeholder 7");
  presentation.resolve(contents.id).text = "Abstract\nIntroduction\nProblem Statement\nObjectives\nProject Scope\nLiterature Survey\nRelated Work\nTechnology Stack\nMethodology\nAdvantages and Limitations\nSystem Architecture\nUML Diagrams\nAlgorithm\nImplementation\nResults\nProject Timeline\nConclusion\nPO, PSO and SDG Mapping";
  presentation.resolve(contents.id).text.style = { typeface: FONT, fontSize: "16pt", color: DARK, autoFit: "shrinkText" };

  // 3. Abstract
  setTitle(2, "Abstract");
  bulletBox(slide(3), [
    "RECORDLINE is a local document intelligence workbench for PDF, DOCX, XLSX, PNG and JPEG evidence.",
    "It extracts passages with page, paragraph, sheet or cell locators and preserves the original source link.",
    "Deterministic analysis identifies related documents, potential inconsistencies, dated events and cited answers.",
    "The application runs without a runtime cloud service or language model and leaves final interpretation to the reviewer.",
  ], { left: 84, top: 162, width: 785, height: 420 }, { fontSize: "19pt", spaceAfterPoints: 14 });
  textBox(slide(3), "Core principle: every conclusion remains traceable to a stored source passage.", { left: 110, top: 595, width: 735, height: 44 }, { fontSize: "17pt", bold: true, color: ORANGE, alignment: "center" });
  note(slide(3), ["Source: docs/RECORDLINE.md, Abstract and objectives."]);

  // 4. Introduction
  setTitle(3, "Introduction");
  bulletBox(slide(4), [
    "Project records often arrive in different office formats and change across proposals, meetings, approvals and final reports.",
    "Manual review makes it difficult to follow which value came from which document and whether a later record confirms or only proposes a change.",
    "RECORDLINE groups the documents inside a workspace and exposes Documents, Graph, Conflicts, Timeline, Ask and Audit views.",
    "A local reviewer can inspect exact evidence before confirming or rejecting a relationship or potential inconsistency.",
  ], { left: 84, top: 165, width: 790, height: 455 }, { fontSize: "18pt", spaceAfterPoints: 14 });

  // 5. Problem statement
  setTitle(4, "Problem Statement");
  textBox(slide(5), "Document collections become difficult to audit when information is distributed across formats, revisions and scanned evidence.", { left: 92, top: 165, width: 770, height: 82 }, { fontSize: "22pt", bold: true, color: DARK, alignment: "center", verticalAlignment: "middle" });
  bulletBox(slide(5), [
    "Search results can lose the exact page or paragraph that supports a claim.",
    "Similar documents may contain different budgets, deadlines or status terms.",
    "Image-based evidence requires OCR, while office files need format-specific extraction.",
    "A private local workflow must avoid sending sensitive records to an external service.",
    "The system must surface uncertainty without deciding which conflicting value is correct.",
  ], { left: 100, top: 290, width: 760, height: 330 }, { fontSize: "18pt", spaceAfterPoints: 10 });

  // 6. Objectives
  setTitle(5, "Objectives");
  bulletBox(slide(6), [
    "Extract stable passages and locators from supported document and image formats.",
    "Normalize project identifiers, monetary values, dates and status terms while retaining raw evidence.",
    "Detect reviewable relationships from entity overlap, wording similarity, explicit references and temporal context.",
    "Identify potential inconsistencies only inside evidence-linked document groups.",
    "Answer workspace questions with ordered citations and an ambiguity notice when sources differ.",
    "Keep processing local, deterministic and testable.",
  ], { left: 84, top: 160, width: 790, height: 465 }, { fontSize: "18pt", spaceAfterPoints: 9 });

  // 7. Scope
  setTitle(6, "Project Scope");
  textBox(slide(7), "Included", { left: 94, top: 158, width: 330, height: 42 }, { fontSize: "21pt", bold: true, color: GREEN, alignment: "center" });
  textBox(slide(7), "Current boundary", { left: 536, top: 158, width: 330, height: 42 }, { fontSize: "21pt", bold: true, color: RED, alignment: "center" });
  bulletBox(slide(7), [
    "Workspace creation and document upload",
    "PDF, DOCX, XLSX, PNG and JPEG extraction",
    "Local OCR for images and image-only PDFs",
    "Relationship graph and potential conflict review",
    "Timeline, cited Ask responses and audit trail",
  ], { left: 76, top: 218, width: 380, height: 380 }, { fontSize: "17pt", spaceAfterPoints: 10 });
  bulletBox(slide(7), [
    "Single user on one local workstation",
    "Loopback access only",
    "No authentication or remote TLS",
    "No automatic truth adjudication",
    "No claim of real-world accuracy from synthetic tests",
  ], { left: 518, top: 218, width: 380, height: 380 }, { fontSize: "17pt", spaceAfterPoints: 10 });

  // 8. Literature survey
  setTitle(7, "Literature Survey");
  addTable(slide(8), [
    ["Reference", "Main contribution", "Relevance to RECORDLINE"],
    ["Salton & Buckley, 1988", "Term weighting for automatic retrieval", "Supports the lexical TF-IDF similarity baseline"],
    ["Smith, 2007", "OCR architecture and adaptive recognition", "Motivates local OCR for scanned evidence"],
    ["W3C PROV-O, 2013", "Standard model for provenance", "Reinforces traceable links from output to source"],
    ["Lewis et al., 2020", "Retrieval-supported knowledge tasks", "Highlights retrieval and citation as key QA components"],
  ], { left: 42, top: 150, width: 875, height: 395 }, [200, 300, 375], { headerSize: 16, bodySize: 14 });
  textBox(slide(8), "Clickable references", { left: 52, top: 558, width: 170, height: 22 }, { fontSize: "12pt", bold: true, color: MUTED });
  linkBox(slide(8), "[1] Salton and Buckley DOI", "https://doi.org/10.1016/0306-4573(88)90021-0", { left: 52, top: 582, width: 395, height: 24 }, { fontSize: "11pt" });
  linkBox(slide(8), "[2] Smith, Tesseract OCR DOI", "https://doi.org/10.1109/ICDAR.2007.4376991", { left: 500, top: 582, width: 395, height: 24 }, { fontSize: "11pt" });
  linkBox(slide(8), "[3] W3C PROV-O Recommendation", "https://www.w3.org/TR/prov-o/", { left: 52, top: 610, width: 395, height: 24 }, { fontSize: "11pt" });
  linkBox(slide(8), "[4] Lewis et al., RAG paper", "https://proceedings.neurips.cc/paper/2020/hash/6b493230-Abstract.html", { left: 500, top: 610, width: 395, height: 24 }, { fontSize: "11pt" });
  textBox(slide(8), "RECORDLINE applies these ideas through deterministic local processing and traceable evidence.", { left: 70, top: 646, width: 820, height: 26 }, { fontSize: "12pt", color: MUTED, alignment: "center" });
  note(slide(8), [
    "Salton, G., and Buckley, C. Term-weighting approaches in automatic text retrieval. DOI: 10.1016/0306-4573(88)90021-0.",
    "Smith, R. An Overview of the Tesseract OCR Engine. DOI: 10.1109/ICDAR.2007.4376991.",
    "W3C. PROV-O: The PROV Ontology. Recommendation, 30 April 2013. https://www.w3.org/standards/history/prov-o/",
    "Lewis, P. et al. Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. NeurIPS 2020. https://proceedings.nips.cc/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html",
  ]);

  // 9. Related work
  setTitle(8, "Related Work");
  const oldRelatedTable = records[8].elements.find((e) => e.kind === "table");
  if (oldRelatedTable) presentation.delete(oldRelatedTable.id);
  addTable(slide(9), [
    ["Approach", "Strength", "Limitation", "RECORDLINE distinction"],
    ["Document management system", "Stores and versions files", "Limited cross-document evidence analysis", "Adds passage-level relationships and review"],
    ["OCR extraction pipeline", "Converts scanned pages into text", "Does not explain how records relate", "Keeps OCR text tied to source locators"],
    ["Semantic or generative QA", "Flexible natural-language answers", "May obscure provenance or add unsupported text", "Uses extractive answers with explicit citations"],
    ["Knowledge graph", "Models entities and links", "Often requires manual curation", "Builds a guarded local evidence graph"],
  ], { left: 32, top: 150, width: 895, height: 405 }, [175, 210, 235, 275], { headerSize: 15, bodySize: 13 });
  textBox(slide(9), "Representative systems and methods", { left: 45, top: 570, width: 250, height: 22 }, { fontSize: "12pt", bold: true, color: MUTED });
  linkBox(slide(9), "Document management: Alfresco Content Services", "https://docs.hyland.com/p/alfresco", { left: 45, top: 596, width: 410, height: 24 });
  linkBox(slide(9), "OCR pipeline: Tesseract architecture", "https://doi.org/10.1109/ICDAR.2007.4376991", { left: 500, top: 596, width: 410, height: 24 });
  linkBox(slide(9), "Retrieval-supported QA: Lewis et al.", "https://proceedings.neurips.cc/paper/2020/hash/6b493230-Abstract.html", { left: 45, top: 626, width: 410, height: 24 });
  linkBox(slide(9), "Knowledge graphs: Neo4j graph concepts", "https://neo4j.com/docs/getting-started/appendix/graphdb-concepts/", { left: 500, top: 626, width: 410, height: 24 });
  note(slide(9), ["Comparison synthesized from the literature on slide 8 and the implemented system boundary in docs/RECORDLINE.md.", "The visible reference labels link to official documentation or the cited primary paper."]);

  // 10. Technology
  setTitle(9, "Technology Stack");
  addTable(slide(10), [
    ["Layer", "Technologies", "Purpose"],
    ["Frontend", "TypeScript, React 19, Vite 8, TanStack", "Workbench, routes and cached API state"],
    ["User interface", "Tailwind CSS, Radix UI, React Flow", "Accessible controls and relationship graph"],
    ["Backend", "Python, FastAPI, Pydantic, Uvicorn", "Typed local HTTP API and validation"],
    ["Data", "SQLAlchemy 2, SQLite", "Local persistence, foreign keys and audit records"],
    ["Extraction", "PyMuPDF, python-docx, openpyxl, Pillow", "Format-specific text and locator extraction"],
    ["Analysis", "Rules, TF-IDF cosine, RapidOCR", "Facts, relationships, OCR and cited retrieval"],
  ], { left: 52, top: 145, width: 855, height: 455 }, [165, 335, 355], { headerSize: 16, bodySize: 13 });
  textBox(slide(10), "Official documentation", { left: 65, top: 610, width: 160, height: 22 }, { fontSize: "12pt", bold: true, color: MUTED });
  linkBox(slide(10), "React", "https://react.dev/", { left: 65, top: 638, width: 110, height: 22 });
  linkBox(slide(10), "FastAPI", "https://fastapi.tiangolo.com/", { left: 205, top: 638, width: 120, height: 22 });
  linkBox(slide(10), "SQLite", "https://www.sqlite.org/docs.html", { left: 355, top: 638, width: 110, height: 22 });
  linkBox(slide(10), "PyMuPDF", "https://pymupdf.readthedocs.io/en/latest/", { left: 500, top: 638, width: 130, height: 22 });
  linkBox(slide(10), "RapidOCR", "https://github.com/RapidAI/RapidOCR", { left: 675, top: 638, width: 135, height: 22 });
  note(slide(10), ["Source: docs/RECORDLINE.md, Technology stack.", "Visible hyperlinks lead to official project documentation."]);

  // 11. Methodology
  setTitle(10, "Proposed Methodology");
  const methodSlide = slide(11);
  const m1 = label(methodSlide, "1  Validate and store", { left: 70, top: 190, width: 220, height: 70 });
  const m2 = label(methodSlide, "2  Extract passages", { left: 370, top: 190, width: 220, height: 70 });
  const m3 = label(methodSlide, "3  Normalize facts", { left: 670, top: 190, width: 220, height: 70 });
  const m4 = label(methodSlide, "4  Score relationships", { left: 670, top: 390, width: 220, height: 70 });
  const m5 = label(methodSlide, "5  Build conflicts and timeline", { left: 370, top: 390, width: 220, height: 70 });
  const m6 = label(methodSlide, "6  Review cited evidence", { left: 70, top: 390, width: 220, height: 70 });
  arrow(methodSlide, m1, m2); arrow(methodSlide, m2, m3); arrow(methodSlide, m3, m4, "bottom", "top"); arrow(methodSlide, m4, m5, "left", "right"); arrow(methodSlide, m5, m6, "left", "right");
  textBox(methodSlide, "Every stored output references persisted evidence. Rejected relationships are excluded from later conflict clustering.", { left: 120, top: 545, width: 720, height: 60 }, { fontSize: "17pt", bold: true, color: ORANGE, alignment: "center" });

  // 12. Advantages and limitations
  setTitle(11, "Advantages and Limitations");
  addTable(slide(12), [
    ["Advantages", "Limitations"],
    ["Local processing protects document confidentiality", "Current deployment supports one local user"],
    ["Passage locators make outputs auditable", "OCR quality depends on image quality and local runtime"],
    ["Deterministic rules provide reproducible behavior", "Rules cover selected facts and document patterns"],
    ["Review states preserve human control", "The system cannot determine which conflicting claim is true"],
    ["Held-out fixtures reduce evaluation leakage", "Synthetic scores do not establish real-world accuracy"],
  ], { left: 55, top: 155, width: 850, height: 470 }, [425, 425], { headerSize: 18, bodySize: 16 });

  // 13. Architecture
  setTitle(12, "System Architecture");
  const arch = slide(13);
  const a1 = label(arch, "Local reviewer", { left: 45, top: 250, width: 145, height: 70 }, "#FFF9F2");
  const a2 = label(arch, "React workbench\n127.0.0.1:8080", { left: 235, top: 250, width: 170, height: 70 });
  const a3 = label(arch, "FastAPI service\n127.0.0.1:8000", { left: 455, top: 250, width: 170, height: 70 });
  const a4 = label(arch, "Bounded queue and\nextraction child", { left: 690, top: 155, width: 210, height: 80 });
  const a5 = label(arch, "Analysis and\nrecompute", { left: 690, top: 350, width: 210, height: 80 });
  const a6 = label(arch, "SQLite", { left: 440, top: 475, width: 150, height: 60 }, "#F4F9F7", GREEN);
  const a7 = label(arch, "Original files", { left: 665, top: 475, width: 150, height: 60 }, "#F4F9F7", GREEN);
  arrow(arch, a1, a2); arrow(arch, a2, a3); arrow(arch, a3, a4, "right", "left"); arrow(arch, a4, a5, "bottom", "top"); arrow(arch, a5, a3, "left", "right"); arrow(arch, a3, a6, "bottom", "top"); arrow(arch, a3, a7, "bottom", "top");
  textBox(arch, "No required runtime cloud or language-model connection", { left: 250, top: 585, width: 500, height: 40 }, { fontSize: "16pt", bold: true, color: MUTED, alignment: "center" });

  // 14. Use case diagram
  setTitle(13, "Use Case Diagram");
  const use = slide(14);
  const actor1 = label(use, "Local reviewer", { left: 45, top: 285, width: 145, height: 70 }, "#FFFFFF");
  const actor2 = label(use, "Operator / developer", { left: 45, top: 455, width: 145, height: 70 }, "#FFFFFF", DARK, "14pt");
  const useCases = [
    ["Create workspace", 270, 165], ["Upload documents", 500, 165], ["Inspect evidence", 730, 165],
    ["Explore graph and timeline", 270, 330], ["Review conflicts", 500, 330], ["Ask cited questions", 730, 330],
    ["Health check, backup and restore", 500, 500],
  ].map(([t, x, y]) => label(use, t, { left: x, top: y, width: 185, height: 65 }, LIGHT, DARK, "14pt"));
  useCases.slice(0, 6).forEach((uc) => arrow(use, actor1, uc));
  arrow(use, actor2, useCases[6]);

  // 15. Sequence diagram
  setTitle(14, "Sequence Diagram");
  const seq = slide(15);
  const participants = [
    ["Reviewer", 55], ["React UI", 235], ["FastAPI", 415], ["Extractor", 595], ["SQLite", 775],
  ];
  const pShapes = participants.map(([name, x]) => {
    const p = label(seq, name, { left: x, top: 150, width: 130, height: 48 }, LIGHT, DARK, "14pt");
    seq.shapes.add({ geometry: "line", position: { left: x + 65, top: 198, width: 0, height: 410 }, fill: "none", line: { style: "dashed", fill: "#B6A48E", width: 1.2 } });
    return p;
  });
  const message = (text, x1, x2, y) => {
    seq.shapes.add({ geometry: "connector", kind: "straight", position: { left: x1, top: y, width: x2 - x1, height: 0 }, line: { fill: ORANGE, width: 1.6 }, tail: { type: "arrow", width: "sm", length: "sm" } });
    textBox(seq, text, { left: Math.min(x1, x2) + 8, top: y - 26, width: Math.abs(x2 - x1) - 16, height: 24 }, { fontSize: "11pt", color: MUTED, alignment: "center" });
  };
  message("Upload supported file", 120, 300, 245);
  message("POST document", 300, 480, 305);
  message("Store queued record", 480, 840, 365);
  message("Extract passages", 480, 660, 425);
  message("Persist facts and evidence", 660, 840, 485);
  message("Poll ready results", 300, 480, 545);
  message("Show cited evidence", 120, 300, 600);

  // 16. Class diagram
  setTitle(15, "Class Diagram");
  const cls = slide(16);
  const c1 = label(cls, "Workspace\nid, name, createdAt", { left: 370, top: 150, width: 220, height: 70 });
  const c2 = label(cls, "Document\nworkspaceId, status, fileDate", { left: 100, top: 290, width: 230, height: 82 });
  const c3 = label(cls, "Passage\ndocumentId, text, locator", { left: 370, top: 290, width: 220, height: 82 });
  const c4 = label(cls, "Fact\ndocumentId, passageId, value", { left: 640, top: 290, width: 220, height: 82 });
  const c5 = label(cls, "Relationship\nsourceDocId, targetDocId, score", { left: 100, top: 470, width: 230, height: 82 });
  const c6 = label(cls, "Conflict / Event / Audit\nworkspaceId and evidence links", { left: 580, top: 470, width: 280, height: 82 });
  arrow(cls, c1, c2, "bottom", "top"); arrow(cls, c1, c3, "bottom", "top"); arrow(cls, c1, c4, "bottom", "top"); arrow(cls, c2, c3); arrow(cls, c3, c4); arrow(cls, c2, c5, "bottom", "top"); arrow(cls, c4, c6, "bottom", "top");
  textBox(cls, "Evidence foreign keys connect derived records back to Passage and Document.", { left: 180, top: 605, width: 600, height: 36 }, { fontSize: "15pt", bold: true, color: ORANGE, alignment: "center" });

  // 17. Activity diagram
  setTitle(16, "Activity Diagram");
  const act = slide(17);
  const n1 = label(act, "Receive upload", { left: 370, top: 145, width: 220, height: 52 }, "#F4F9F7", GREEN);
  const n2 = label(act, "Extension, signature and limits valid?", { left: 300, top: 230, width: 360, height: 60 });
  const reject = label(act, "Return safe error", { left: 705, top: 230, width: 180, height: 60 }, "#FFF0EE", RED);
  const n3 = label(act, "Store UUID-named original", { left: 370, top: 330, width: 220, height: 55 });
  const n4 = label(act, "Extract passages and locators", { left: 370, top: 425, width: 220, height: 55 });
  const n5 = label(act, "Normalize facts and score links", { left: 370, top: 520, width: 220, height: 55 });
  const n6 = label(act, "Persist evidence and mark ready", { left: 370, top: 615, width: 220, height: 48 }, "#F4F9F7", GREEN);
  arrow(act, n1, n2, "bottom", "top"); arrow(act, n2, reject, "right", "left"); arrow(act, n2, n3, "bottom", "top"); arrow(act, n3, n4, "bottom", "top"); arrow(act, n4, n5, "bottom", "top"); arrow(act, n5, n6, "bottom", "top");
  textBox(act, "No", { left: 662, top: 238, width: 40, height: 24 }, { fontSize: "12pt", bold: true, color: RED, alignment: "center" });
  textBox(act, "Yes", { left: 590, top: 296, width: 50, height: 24 }, { fontSize: "12pt", bold: true, color: GREEN, alignment: "center" });
  linkBox(act, "OWASP File Upload guidance", "https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html", { left: 720, top: 655, width: 200, height: 22 }, { fontSize: "10pt", alignment: "right" });

  // 18. Procedure / algorithm
  setTitle(17, "Procedure and Algorithm");
  textBox(slide(18), [
    "1. Generate candidate document pairs inside one workspace.",
    "2. Calculate entity overlap E, TF-IDF similarity S, explicit-reference signal R and temporal compatibility T.",
    "3. Apply project-identifier mismatch guards before scoring.",
    "4. Compute score = 0.45E + 0.25S + 0.20R + 0.10T and retain scores at or above 0.42.",
    "5. Form connected components from non-rejected relationships.",
    "6. Compare normalized values inside each component and preserve evidence for every result.",
    "7. Retrieve passages for Ask and render an extractive answer with ordered citations.",
  ].join("\n\n"), { left: 86, top: 150, width: 790, height: 455 }, { fontSize: "16pt" });
  textBox(slide(18), "The method reports hypotheses and ambiguity. The reviewer records the final decision.", { left: 100, top: 620, width: 760, height: 36 }, { fontSize: "15pt", bold: true, color: ORANGE, alignment: "center" });
  linkBox(slide(18), "TF-IDF implementation reference", "https://scikit-learn.org/stable/modules/generated/sklearn.feature_extraction.text.TfidfVectorizer.html", { left: 185, top: 662, width: 280, height: 22 }, { fontSize: "10pt", alignment: "center" });
  linkBox(slide(18), "Foundational term-weighting paper", "https://doi.org/10.1016/0306-4573(88)90021-0", { left: 500, top: 662, width: 280, height: 22 }, { fontSize: "10pt", alignment: "center" });

  // 19. Implementation: documents
  setTitle(18, "Implementation: Documents Workspace");
  slide(19).images.add({ blob: screenshotBytes.documents, contentType: "image/png", alt: "RECORDLINE document upload and management screen", fit: "contain", position: { left: 85, top: 145, width: 790, height: 500 } });
  textBox(slide(19), "The current UI retains the DocTrace implementation label; the reader-facing project name is RECORDLINE.", { left: 115, top: 653, width: 730, height: 24 }, { fontSize: "10pt", color: MUTED, alignment: "center" });
  note(slide(19), ["Screenshot source: docs/Images/figure-7-3-document-upload-management.png."]);

  // 20. Implementation: graph
  setTitle(19, "Relationship Graph Interface");
  slide(20).images.add({ blob: screenshotBytes.graph, contentType: "image/png", alt: "RECORDLINE interactive document relationship graph", fit: "contain", position: { left: 85, top: 145, width: 790, height: 500 } });
  note(slide(20), ["Screenshot source: docs/Images/figure-7-5-interactive-document-relationship-graph.png."]);

  // 21. Results
  setTitle(20, "Results");
  textBox(slide(21), "31", { left: 70, top: 175, width: 145, height: 70 }, { fontSize: "38pt", bold: true, color: ORANGE, alignment: "center" });
  textBox(slide(21), "backend tests passed", { left: 55, top: 245, width: 175, height: 46 }, { fontSize: "15pt", color: MUTED, alignment: "center" });
  textBox(slide(21), "17", { left: 260, top: 175, width: 145, height: 70 }, { fontSize: "38pt", bold: true, color: ORANGE, alignment: "center" });
  textBox(slide(21), "frontend tests passed", { left: 245, top: 245, width: 175, height: 46 }, { fontSize: "15pt", color: MUTED, alignment: "center" });
  textBox(slide(21), "22", { left: 165, top: 330, width: 145, height: 70 }, { fontSize: "38pt", bold: true, color: GREEN, alignment: "center" });
  textBox(slide(21), "generated scenario documents", { left: 125, top: 400, width: 225, height: 52 }, { fontSize: "15pt", color: MUTED, alignment: "center" });
  slide(21).images.add({ blob: screenshotBytes.ask, contentType: "image/png", alt: "RECORDLINE evidence-based answer with citations", fit: "contain", position: { left: 445, top: 145, width: 455, height: 440 } });
  textBox(slide(21), "Hybrid regression results reached 100% on annotated synthetic targets. These scores do not represent real-world accuracy.", { left: 70, top: 605, width: 825, height: 54 }, { fontSize: "13pt", color: RED, alignment: "center" });
  note(slide(21), ["Sources: docs/test-report.md and evaluation_report.md.", "Screenshot source: docs/Images/figure-7-8-evidence-based-question-answering.png."]);

  // 22. Timeline
  setTitle(21, "Project Timeline");
  addTable(slide(22), [
    ["Period", "Project phase", "Work completed"],
    ["20-31 Aug 2026", "Planning and requirements", "Defined the problem, project scope, user workflow and evidence-first objectives"],
    ["1-15 Sep 2026", "Architecture and design", "Designed the React, FastAPI and SQLite architecture with workspace-based navigation"],
    ["16-30 Sep 2026", "Document processing", "Implemented secure upload, PDF and DOCX extraction, OCR and source locators"],
    ["1-20 Oct 2026", "Analysis features", "Built fact extraction, relationship scoring, conflict review, timeline and cited answers"],
    ["21 Oct-10 Nov 2026", "Integration and testing", "Integrated the interface and completed backend, frontend and held-out evaluation tests"],
    ["11-17 Nov 2026", "Documentation and completion", "Finalized figures, technical documentation and the editable project presentation"],
  ], { left: 45, top: 145, width: 870, height: 475 }, [165, 255, 450], { headerSize: 16, bodySize: 13 });
  textBox(slide(22), "Project duration: 20 August 2026 to 17 November 2026  |  Status: Completed", { left: 105, top: 635, width: 750, height: 30 }, { fontSize: "13pt", bold: true, color: GREEN, alignment: "center" });
  note(slide(22), ["Timeline updated to show the full project period from 20 August 2026 through completion on 17 November 2026."]);

  // 23. Conclusion
  setTitle(22, "Conclusion");
  bulletBox(slide(23), [
    "RECORDLINE demonstrates a complete local workflow from document upload to evidence-backed review.",
    "Format-specific extraction and OCR preserve source locators instead of reducing files to untraceable text.",
    "Relationship scoring, potential-conflict detection and timeline construction remain deterministic and reviewable.",
    "Cited answers expose different source values and state ambiguity without selecting a winner.",
    "The current build is suitable for local academic demonstration and further evaluation, not public multi-user deployment.",
  ], { left: 88, top: 175, width: 785, height: 385 }, { fontSize: "19pt", spaceAfterPoints: 13 });
  textBox(slide(23), "Future work: broader real-world evaluation, user authentication, deletion/export controls and stronger parser isolation.", { left: 100, top: 590, width: 760, height: 58 }, { fontSize: "16pt", bold: true, color: ORANGE, alignment: "center" });

  // 24. Mapping
  setTitle(23, "PO, PSO and SDG Mapping");
  addTable(slide(24), [
    ["Category", "Mapped outcome", "Project evidence"],
    ["PO1 / PO2", "Engineering knowledge and problem analysis", "Document extraction, normalization and guarded relationship scoring"],
    ["PO3 / PO5", "Solution design and modern tool usage", "React, FastAPI, SQLite, OCR and automated tests"],
    ["PO8 / PO10", "Ethics and communication", "Ambiguity disclosure, traceable citations and review records"],
    ["PO12", "Lifelong learning", "Evaluation of retrieval, OCR and evidence provenance methods"],
    ["PSO1 / PSO2", "Intelligent systems and software development", "Local document intelligence pipeline and full-stack implementation"],
    ["SDG 9", "Industry, innovation and infrastructure", "Auditable digital document-processing infrastructure"],
    ["SDG 16", "Accountable institutions", "Source traceability and explicit human review of disputed records"],
  ], { left: 38, top: 145, width: 885, height: 500 }, [145, 300, 440], { headerSize: 16, bodySize: 13 });
  textBox(slide(24), "Confirm PO and PSO wording against the department syllabus before final submission.", { left: 110, top: 655, width: 740, height: 26 }, { fontSize: "11pt", color: RED, alignment: "center" });

  // Remove every unused placeholder inherited into the working slides. These
  // otherwise remain visible as "Click to add text/image" boxes in PowerPoint
  // even when static rendering does not show them.
  const blankLayout = presentation.layouts.items.find((layout) => layout.name === "Blank");
  if (!blankLayout) throw new Error("The template's Blank layout was not found");

  const removedPlaceholders = [];
  for (let i = 0; i < presentation.slides.items.length; i += 1) {
    const currentSlide = presentation.slides.getItem(i);
    const unused = [...currentSlide.placeholders.unfilled];
    for (const placeholder of unused) {
      removedPlaceholders.push({ slide: i + 1, name: placeholder.name ?? "unnamed", id: placeholder.id });
      placeholder.delete();
    }
    currentSlide.setLayout(blankLayout);
  }
  await fs.writeFile(path.join(buildDir, "removed-placeholders.json"), JSON.stringify(removedPlaceholders, null, 2), "utf8");

  const remainingUnused = presentation.slides.items.flatMap((currentSlide, index) =>
    [...currentSlide.placeholders.unfilled].map((placeholder) => ({ slide: index + 1, name: placeholder.name ?? "unnamed", id: placeholder.id })),
  );
  if (remainingUnused.length) {
    throw new Error(`Unused placeholders remain after cleanup: ${JSON.stringify(remainingUnused)}`);
  }

  // Render and inspect the completed draft.
  const finalInspect = await presentation.inspect({
    select: "$.slides[*]",
    include: ["id", "index", "title", "elements.kind", "elements.text", "elements.position", "notes.text"],
  });
  await fs.writeFile(path.join(buildDir, "final-content.ndjson"), finalInspect.ndjson, "utf8");

  for (let i = 0; i < presentation.slides.items.length; i += 1) {
    const s = presentation.slides.getItem(i);
    const png = await presentation.export({ slide: s, format: "png", scale: 1 });
    await fs.writeFile(path.join(renderDir, `slide-${String(i + 1).padStart(2, "0")}.png`), new Uint8Array(await png.arrayBuffer()));
  }
  const montage = await presentation.export({ format: "webp", montage: true, scale: 0.55 });
  await fs.writeFile(path.join(buildDir, "montage.webp"), new Uint8Array(await montage.arrayBuffer()));

  const sourceBytes = await fs.readFile(source);
  const sourceSha256 = crypto.createHash("sha256").update(sourceBytes).digest("hex");
  const candidatePath = path.join(buildDir, "candidate.pptx");
  await (await PresentationFile.exportPptx(presentation)).save(candidatePath);

  const requirements = {
    explicitTotalSlideCount: 24,
    requiredNativeTableOwnerSlides: [1, 8, 9, 10, 12, 22, 24],
    requiredNativeChartOwnerSlides: [],
    workspaceDir,
  };
  const fontPolicy = {
    basis: "reference",
    families: [FONT],
    referencePath: source,
    referenceSha256: sourceSha256,
  };
  const result = await finalizePresentation({
    ...requirements,
    workspaceDir,
    candidatePath,
    finalPath: FINAL_PPTX,
    pythonExecutable: RUNTIME_PYTHON,
    integrityValidatorPath: path.join(SKILL_DIR, "container_tools", "inspect_presentation_package_integrity.py"),
    layoutValidatorPath: path.join(SKILL_DIR, "container_tools", "inspect_presentation_layout_geometry.py"),
    layoutArgs: [
      "--expected-slide-size-emu", "9144000,6858000",
      "--validate-bullet-geometry",
      "--validate-heading-fit",
      ...requirements.requiredNativeTableOwnerSlides.flatMap((number) => ["--require-native-table-slide", String(number)]),
    ],
    requiredNativeTableOwnerSlides: requirements.requiredNativeTableOwnerSlides,
    fontPolicy,
    verifyArtifactToolImport: true,
    receiptPath: path.join(buildDir, "validation-clickable-sources.json"),
  });

  await fs.mkdir(path.dirname(OUTPUT_PPTX), { recursive: true });
  await fs.copyFile(FINAL_PPTX, OUTPUT_PPTX);

  console.log(JSON.stringify({ FINAL_PPTX: OUTPUT_PPTX, renderDir, result }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
