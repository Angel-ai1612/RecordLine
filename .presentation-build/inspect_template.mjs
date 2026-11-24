import fs from "node:fs/promises";
import path from "node:path";
import { FileBlob, PresentationFile } from "@oai/artifact-tool";

const source = "C:/Users/MD Abdul Rahman/Downloads/MINI PROJECTS  REVIEW  TEMPLATE AI&ML.pptx";
const outputDir = "C:/Users/MD Abdul Rahman/Downloads/doctrace2/.presentation-build/template-inspection";

async function writeBlob(filePath, blob) {
  await fs.writeFile(filePath, new Uint8Array(await blob.arrayBuffer()));
}

await fs.mkdir(outputDir, { recursive: true });
const presentation = await PresentationFile.importPptx(await FileBlob.load(source));

const content = await presentation.inspect({
  select: "$.slides[*]",
  include: [
    "id", "index", "layout", "title",
    "elements.id", "elements.kind", "elements.name", "elements.text",
    "elements.position", "elements.style", "elements.alt", "notes.text",
  ],
});
await fs.writeFile(path.join(outputDir, "content.ndjson"), content.ndjson, "utf8");

const layoutSummary = {
  slideSize: presentation.slideSize,
  slideCount: presentation.slides.items.length,
  masters: presentation.masters.items.map((master) => ({
    id: master.id,
    name: master.name,
  })),
  layouts: presentation.layouts.items.map((layout) => ({
    id: layout.id,
    name: layout.name,
    placeholders: layout.placeholders.summary(),
  })),
  slides: presentation.slides.items.map((slide, index) => ({
    index,
    id: slide.id,
    layout: slide.layout?.name ?? slide.layoutId ?? null,
    placeholders: slide.placeholders.summary(),
  })),
};
await fs.writeFile(path.join(outputDir, "structure.json"), JSON.stringify(layoutSummary, null, 2), "utf8");

for (let i = 0; i < presentation.slides.items.length; i += 1) {
  const slide = presentation.slides.getItem(i);
  await writeBlob(path.join(outputDir, `slide-${String(i + 1).padStart(2, "0")}.png`), await presentation.export({ slide, format: "png", scale: 1 }));
  const layout = await slide.export({ format: "layout", detail: "full" });
  await fs.writeFile(path.join(outputDir, `slide-${String(i + 1).padStart(2, "0")}.layout.json`), await layout.text(), "utf8");
}

await writeBlob(path.join(outputDir, "montage.webp"), await presentation.export({ format: "webp", montage: true, scale: 0.6 }));
console.log(JSON.stringify({ outputDir, ...layoutSummary }, null, 2));
