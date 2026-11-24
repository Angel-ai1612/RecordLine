import {
  BaseEdge,
  EdgeLabelRenderer,
  Handle,
  Position,
  ReactFlow,
  ReactFlowProvider,
  getBezierPath,
  type Edge,
  type EdgeProps,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import { animate, createDrawable, createScope } from "animejs";
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import type { Document, Entity, Graph, Relationship } from "@/api/types";
import { FILE_LABEL, REL_LABEL, STATUS_LABEL } from "@/lib/format";
import { StatusTrace, useReducedMotion } from "@/animations/motion";

type DocData = {
  doc: Document;
  selected: boolean;
  index: number;
  interactive: boolean;
  onActivate?: () => void;
};
type EntData = { entity: Entity; selected: boolean; index: number; onActivate?: () => void };
type RelData = {
  rel: Relationship;
  selected: boolean;
  showLabel: boolean;
  ariaLabel: string;
  onActivate?: () => void;
};

function GraphNodeReveal({ index, children }: { index: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!ref.current || reduce) return;
    const scope = createScope({ root: ref.current }).add(() => {
      animate(ref.current!, {
        opacity: [0, 1],
        scale: [0.94, 1],
        duration: 280,
        delay: Math.min(index * 45, 220),
        ease: "out(3)",
      });
    });
    return () => scope.revert();
  }, [index, reduce]);
  return <div ref={ref}>{children}</div>;
}

function DocNode({ data }: NodeProps<Node<DocData>>) {
  const { doc, selected, index } = data;
  const busy = doc.status !== "ready" && doc.status !== "failed";
  return (
    <GraphNodeReveal index={index}>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
      <button
        type="button"
        aria-label={`Document ${doc.filename}, ${STATUS_LABEL[doc.status]}. Inspect evidence`}
        onClick={(event) => {
          event.stopPropagation();
          data.onActivate?.();
        }}
        data-motion="graph-node"
        className={`paper-surface w-[200px] px-4 py-3 text-left ${selected ? "outline outline-2 outline-offset-2 outline-signal" : ""}`}
      >
        <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-wider text-paper-muted">
          <span>{FILE_LABEL[doc.fileType]}</span>
          <span className={doc.status === "failed" ? "text-signal" : ""}>
            {busy || doc.status === "failed" ? STATUS_LABEL[doc.status] : doc.fileDate}
          </span>
        </div>
        <div className="mt-1.5 truncate font-display text-[0.95rem]">{doc.filename}</div>
        {busy && (
          <div className="mt-2 h-px w-full bg-paper-border">
            <StatusTrace className="h-px bg-signal" />
          </div>
        )}
      </button>
    </GraphNodeReveal>
  );
}

function EntityNode({ data }: NodeProps<Node<EntData>>) {
  return (
    <GraphNodeReveal index={data.index + 2}>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
      <button
        type="button"
        aria-label={`${data.entity.type} entity ${data.entity.name}. Inspect evidence`}
        onClick={(event) => {
          event.stopPropagation();
          data.onActivate?.();
        }}
        data-motion="graph-node"
        className={`border bg-background px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wider ${
          data.selected ? "border-signal text-signal" : "border-hairline text-muted-foreground"
        }`}
      >
        {data.entity.name}
      </button>
    </GraphNodeReveal>
  );
}

function AnimatedEdgePath({
  path,
  stroke,
  strokeWidth,
  opacity,
}: {
  path: string;
  stroke: string;
  strokeWidth: number;
  opacity: number;
}) {
  const ref = useRef<SVGPathElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!ref.current || reduce) return;
    const scope = createScope({ root: ref.current }).add(() => {
      animate(createDrawable(ref.current!), {
        draw: ["0 0", "0 1"],
        duration: 520,
        delay: 120,
        ease: "inOut(2)",
      });
    });
    return () => scope.revert();
  }, [reduce]);
  return (
    <path
      ref={ref}
      d={path}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      opacity={opacity}
      style={{ pointerEvents: "none" }}
    />
  );
}

function RelEdge(props: EdgeProps<Edge<RelData>>) {
  const { sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, data, id } = props;
  const [path, lx, ly] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
  });
  if (!data) return null;
  const { rel, selected, showLabel } = data;
  const isConflict = rel.type === "contradicts";
  const stroke = isConflict
    ? "var(--warning)"
    : selected
      ? "var(--signal)"
      : rel.reviewStatus === "rejected"
        ? "var(--destructive)"
        : "var(--faint)";
  return (
    <>
      <BaseEdge id={`${id}-hit`} path={path} style={{ stroke: "transparent", strokeWidth: 18 }} />
      {rel.reviewStatus === "pending" ? (
        <path
          d={path}
          fill="none"
          stroke={stroke}
          strokeWidth={selected ? 2 : 1 + rel.score}
          strokeDasharray="5 5"
          style={{ pointerEvents: "none" }}
        />
      ) : (
        <AnimatedEdgePath
          path={path}
          stroke={stroke}
          strokeWidth={selected ? 2 : 1 + rel.score}
          opacity={rel.reviewStatus === "rejected" ? 0.4 : 1}
        />
      )}
      {showLabel && (
        <EdgeLabelRenderer>
          <button
            type="button"
            aria-label={data.ariaLabel}
            onClick={(event) => {
              event.stopPropagation();
              data.onActivate?.();
            }}
            className={`nodrag nopan absolute border bg-background px-1.5 py-0.5 font-mono text-[0.6rem] ${
              selected || isConflict
                ? "border-signal text-signal"
                : "border-hairline text-muted-foreground"
            }`}
            style={{
              transform: `translate(-50%, -50%) translate(${lx}px, ${ly}px)`,
              pointerEvents: "all",
            }}
          >
            {Math.round(rel.score * 100)}
          </button>
        </EdgeLabelRenderer>
      )}
    </>
  );
}

const nodeTypes = { doc: DocNode, entity: EntityNode };
const edgeTypes = { rel: RelEdge };

export interface DocGraphProps {
  graph: Graph;
  showEntities?: boolean;
  selectedId?: string | null;
  interactive?: boolean;
  visibleRelIds?: Set<string>;
  onSelectDoc?: (d: Document) => void;
  onSelectEntity?: (e: Entity) => void;
  onSelectRel?: (r: Relationship) => void;
}

function Inner({
  graph,
  showEntities = true,
  selectedId,
  interactive = true,
  visibleRelIds,
  onSelectDoc,
  onSelectEntity,
  onSelectRel,
}: DocGraphProps) {
  const { nodes, edges } = useMemo(() => {
    const ready = new Set(graph.documents.filter((d) => d.status === "ready").map((d) => d.id));
    const documentsById = new Map(graph.documents.map((document) => [document.id, document]));

    const nodes: Node[] = graph.documents.map((doc, index) => {
      const angle = (index * Math.PI * 2) / Math.max(graph.documents.length, 1);
      const pos = { x: 450 + Math.cos(angle) * 380, y: 320 + Math.sin(angle) * 280 };
      return {
        id: doc.id,
        type: "doc",
        position: pos,
        data: {
          doc,
          selected: selectedId === doc.id,
          index,
          interactive,
          onActivate: onSelectDoc ? () => onSelectDoc(doc) : undefined,
        },
        focusable: false,
      };
    });
    const edges: Edge[] = graph.relationships
      .filter((r) => ready.has(r.sourceDocId) && ready.has(r.targetDocId))
      .filter((r) => !visibleRelIds || visibleRelIds.has(r.id))
      .map((rel) => {
        const source = documentsById.get(rel.sourceDocId)?.filename ?? rel.sourceDocId;
        const target = documentsById.get(rel.targetDocId)?.filename ?? rel.targetDocId;
        const ariaLabel = `${REL_LABEL[rel.type]} relationship from ${source} to ${target}, score ${Math.round(rel.score * 100)} percent. Inspect evidence`;
        return {
          id: rel.id,
          source: rel.sourceDocId,
          target: rel.targetDocId,
          type: "rel",
          data: {
            rel,
            selected: selectedId === rel.id,
            showLabel: true,
            ariaLabel,
            onActivate: onSelectRel ? () => onSelectRel(rel) : undefined,
          },
          focusable: false,
        };
      });
    if (showEntities) {
      graph.entities.forEach((entity, index) => {
        nodes.push({
          id: entity.id,
          type: "entity",
          position: { x: 290 + (index % 3) * 160, y: 210 + Math.floor(index / 3) * 130 },
          data: {
            entity,
            selected: selectedId === entity.id,
            index,
            onActivate: onSelectEntity ? () => onSelectEntity(entity) : undefined,
          },
          focusable: false,
        });
        entity.documentIds
          .filter((d) => ready.has(d))
          .forEach((d) =>
            edges.push({
              id: `m-${entity.id}-${d}`,
              source: entity.id,
              target: d,
              style: { stroke: "var(--hairline)", strokeWidth: 1 },
              selectable: false,
              focusable: false,
            }),
          );
      });
    }
    return { nodes, edges };
  }, [
    graph,
    showEntities,
    selectedId,
    interactive,
    visibleRelIds,
    onSelectDoc,
    onSelectEntity,
    onSelectRel,
  ]);

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      edgeTypes={edgeTypes}
      fitView
      fitViewOptions={{ padding: 0.06 }}
      minZoom={0.25}
      maxZoom={2.5}
      nodesDraggable={interactive}
      nodesConnectable={false}
      panOnDrag={interactive}
      zoomOnScroll={interactive}
      zoomOnPinch={interactive}
      zoomOnDoubleClick={false}
      preventScrolling={false}
      proOptions={{ hideAttribution: true }}
      onNodeClick={(_, n) => {
        if (n.type === "doc") onSelectDoc?.((n.data as DocData).doc);
        else if (n.type === "entity") onSelectEntity?.((n.data as EntData).entity);
      }}
      onEdgeClick={(_, e) => e.type === "rel" && onSelectRel?.((e.data as RelData).rel)}
    />
  );
}

export function DocGraph(props: DocGraphProps) {
  return (
    <ReactFlowProvider>
      <Inner {...props} />
    </ReactFlowProvider>
  );
}
