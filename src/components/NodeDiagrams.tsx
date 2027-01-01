import { HUB_NODES, WORKFLOW_PILLS } from "@/lib/content";

/** Band 3: Minimalist Hub-and-Spoke Evidence Diagram */
export function HubAndSpokeDiagram() {
  return (
    <div className="relative mx-auto mt-14 w-full max-w-[740px]">
      {/* Desktop SVG radial connectors + positioned white pills */}
      <div className="hidden sm:block relative aspect-[16/9] w-full">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full pointer-events-none"
          aria-hidden="true"
        >
          {HUB_NODES.map((node) => (
            <line
              key={node.label}
              x1="50"
              y1="50"
              x2={node.x}
              y2={node.y}
              stroke="var(--connector)"
              strokeWidth="0.35"
            />
          ))}
          <circle
            cx="50"
            cy="50"
            r="26"
            fill="none"
            stroke="var(--border-hairline)"
            strokeWidth="0.25"
            strokeDasharray="1.2 1.4"
          />
        </svg>

        {/* Center active blue-outlined circle */}
        <div
          className="node-pill-active absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-36 w-36 flex-col items-center justify-center rounded-full text-center px-4"
        >
          <span
            className="mb-1.5 h-2 w-2 rounded-full"
            style={{ backgroundColor: "var(--accent)" }}
            aria-hidden="true"
          />
          <span className="text-[13px] font-semibold leading-tight">
            Complete Claim File
          </span>
        </div>

        {/* 5 surrounding white pills */}
        {HUB_NODES.map((node) => (
          <div
            key={node.label}
            className="node-pill absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-4 py-2 text-[13px] font-medium whitespace-nowrap"
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          >
            {node.label}
          </div>
        ))}
      </div>

      {/* Mobile clean stacked hub */}
      <div className="sm:hidden flex flex-col items-center gap-3">
        <div className="node-pill-active flex h-28 w-28 flex-col items-center justify-center rounded-full text-center px-3">
          <span
            className="mb-1 h-2 w-2 rounded-full"
            style={{ backgroundColor: "var(--accent)" }}
            aria-hidden="true"
          />
          <span className="text-xs font-semibold leading-tight">
            Complete Claim File
          </span>
        </div>
        <div className="h-5 w-px" style={{ backgroundColor: "var(--connector)" }} />
        <div className="flex flex-wrap justify-center gap-2">
          {HUB_NODES.map((node) => (
            <span
              key={node.label}
              className="node-pill rounded-full px-3.5 py-2 text-xs font-medium"
            >
              {node.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Band 5: Minimalist Horizontal Dashed-Line Workflow Node Graph */
export function WorkflowNodeGraph() {
  return (
    <div className="mx-auto mt-14 max-w-6xl">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-center gap-3 lg:gap-0">
        {/* Start Report (blue-outlined active pill) */}
        <div className="flex justify-center">
          <span className="node-pill-active rounded-full px-5 py-2.5 text-[13px] font-semibold whitespace-nowrap">
            Start Report
          </span>
        </div>

        {WORKFLOW_PILLS.map((label) => (
          <div key={label} className="flex flex-col lg:flex-row items-center">
            <span
              className="h-5 w-px lg:h-px lg:w-6 border-l lg:border-l-0 lg:border-t border-dashed shrink-0"
              style={{ borderColor: "var(--connector)" }}
              aria-hidden="true"
            />
            <span className="node-pill rounded-full px-4 py-2.5 text-[12.5px] font-medium whitespace-nowrap text-center">
              {label}
            </span>
          </div>
        ))}

        {/* End node: crisp blue dot + label */}
        <div className="flex flex-col lg:flex-row items-center">
          <span
            className="h-5 w-px lg:h-px lg:w-6 border-l lg:border-l-0 lg:border-t border-dashed shrink-0"
            style={{ borderColor: "var(--connector)" }}
            aria-hidden="true"
          />
          <span className="inline-flex items-center gap-2 px-2 py-1 text-[13px] font-semibold whitespace-nowrap">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: "var(--accent)", boxShadow: "0 0 0 4px var(--accent-soft)" }}
              aria-hidden="true"
            />
            Insurer Review
          </span>
        </div>
      </div>
    </div>
  );
}

/** Band 7 Mini Diagram 01: Pipeline */
export function MiniPipelineDiagram() {
  const items = ["Collision", "Live Photos", "Police Report", "Sent"];
  return (
    <div className="flex flex-wrap items-center justify-center gap-y-3 py-8 px-4">
      {items.map((item, i) => (
        <div key={item} className="flex items-center">
          <span
            className={`rounded-full px-3.5 py-2 text-[12.5px] font-medium whitespace-nowrap ${
              i === items.length - 1 ? "node-pill-active" : "node-pill"
            }`}
          >
            {item}
          </span>
          {i < items.length - 1 && (
            <span
              className="w-5 border-t border-dashed"
              style={{ borderColor: "var(--connector)" }}
              aria-hidden="true"
            />
          )}
        </div>
      ))}
    </div>
  );
}

/** Band 7 Mini Diagram 02: Small Business Hub */
export function MiniBusinessHubDiagram() {
  const spokes = ["Shop", "Equipment", "Receipts", "Ownership"];
  return (
    <div className="relative mx-auto flex flex-col items-center justify-center gap-4 py-6 px-4">
      <div className="grid grid-cols-2 gap-3">
        {spokes.slice(0, 2).map((s) => (
          <span key={s} className="node-pill rounded-full px-4 py-2 text-[12.5px] font-medium text-center">
            {s}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <span className="h-px w-8 border-t border-dashed" style={{ borderColor: "var(--connector)" }} />
        <span className="node-pill-active rounded-full px-5 py-2.5 text-[13px] font-semibold">
          Loss File
        </span>
        <span className="h-px w-8 border-t border-dashed" style={{ borderColor: "var(--connector)" }} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        {spokes.slice(2).map((s) => (
          <span key={s} className="node-pill rounded-full px-4 py-2 text-[12.5px] font-medium text-center">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Band 7 Mini Diagram 03: Tree / Assisted Intake */
export function MiniTreeDiagram() {
  const sources = ["Policyholder", "Branch Clerk", "Garage"];
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 py-6 px-4">
      <div className="flex flex-col gap-2.5">
        {sources.map((s) => (
          <span key={s} className="node-pill rounded-full px-4 py-2 text-[12.5px] font-medium text-center whitespace-nowrap">
            {s}
          </span>
        ))}
      </div>
      <svg
        width="44"
        height="96"
        viewBox="0 0 44 96"
        fill="none"
        className="hidden sm:block shrink-0"
        aria-hidden="true"
      >
        <path d="M0 14 C22 14, 22 48, 44 48" stroke="var(--connector)" strokeWidth="1.2" strokeDasharray="3 3" />
        <path d="M0 48 L44 48" stroke="var(--connector)" strokeWidth="1.2" strokeDasharray="3 3" />
        <path d="M0 82 C22 82, 22 48, 44 48" stroke="var(--connector)" strokeWidth="1.2" strokeDasharray="3 3" />
      </svg>
      <span
        className="sm:hidden h-5 border-l border-dashed"
        style={{ borderColor: "var(--connector)" }}
        aria-hidden="true"
      />
      <span className="node-pill-active rounded-full px-5 py-2.5 text-[13px] font-semibold whitespace-nowrap">
        Clean File
      </span>
    </div>
  );
}
