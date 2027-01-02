const SPOKE_COORDS = [
  { x: 50, y: 12 },
  { x: 86, y: 36 },
  { x: 76, y: 82 },
  { x: 24, y: 82 },
  { x: 14, y: 36 },
] as const;

/** Minimalist Hub-and-Spoke Verified Claim Record Diagram */
export function HubAndSpokeDiagram({
  center,
  spokes,
}: {
  center: string;
  spokes: [string, string, string, string, string];
}) {
  return (
    <div className="relative mx-auto mt-14 w-full max-w-[740px]">
      <div className="hidden sm:block relative aspect-[16/9] w-full">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full pointer-events-none"
          aria-hidden="true"
        >
          {SPOKE_COORDS.map((c, idx) => (
            <line
              key={idx}
              x1="50"
              y1="50"
              x2={c.x}
              y2={c.y}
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

        <div className="node-pill-active absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-36 w-36 flex-col items-center justify-center rounded-full text-center px-4">
          <span
            className="mb-1.5 h-2 w-2 rounded-full"
            style={{ backgroundColor: "var(--accent)" }}
            aria-hidden="true"
          />
          <span className="text-[13px] font-semibold leading-tight">{center}</span>
        </div>

        {spokes.map((label, idx) => (
          <div
            key={idx}
            className="node-pill absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-4 py-2 text-[13px] font-medium whitespace-nowrap"
            style={{ left: `${SPOKE_COORDS[idx].x}%`, top: `${SPOKE_COORDS[idx].y}%` }}
          >
            {label}
          </div>
        ))}
      </div>

      <div className="sm:hidden flex flex-col items-center gap-3">
        <div className="node-pill-active flex h-28 w-28 flex-col items-center justify-center rounded-full text-center px-3">
          <span
            className="mb-1 h-2 w-2 rounded-full"
            style={{ backgroundColor: "var(--accent)" }}
            aria-hidden="true"
          />
          <span className="text-xs font-semibold leading-tight">{center}</span>
        </div>
        <div className="h-5 w-px" style={{ backgroundColor: "var(--connector)" }} />
        <div className="flex flex-wrap justify-center gap-2">
          {spokes.map((label, idx) => (
            <span
              key={idx}
              className="node-pill rounded-full px-3.5 py-2 text-xs font-medium"
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Horizontal Dashed-Line Workflow Node Graph */
export function WorkflowNodeGraph({
  start,
  pills,
  end,
}: {
  start: string;
  pills: [string, string, string, string, string];
  end: string;
}) {
  return (
    <div className="mx-auto mt-14 max-w-6xl">
      <div className="flex flex-col lg:flex-row lg:flex-wrap lg:items-center lg:justify-center gap-3 lg:gap-y-4 lg:gap-x-0">
        <div className="flex justify-center">
          <span className="node-pill-active rounded-full px-5 py-2.5 text-[13px] font-semibold whitespace-nowrap">
            {start}
          </span>
        </div>

        {pills.map((label, idx) => (
          <div key={idx} className="flex flex-col lg:flex-row items-center">
            <span
              className="h-5 w-px lg:h-px lg:w-5 border-l lg:border-l-0 lg:border-t border-dashed shrink-0"
              style={{ borderColor: "var(--connector)" }}
              aria-hidden="true"
            />
            <span className="node-pill rounded-full px-3.5 py-2.5 text-[12.5px] font-medium whitespace-nowrap text-center">
              {label}
            </span>
          </div>
        ))}

        <div className="flex flex-col lg:flex-row items-center">
          <span
            className="h-5 w-px lg:h-px lg:w-5 border-l lg:border-l-0 lg:border-t border-dashed shrink-0"
            style={{ borderColor: "var(--connector)" }}
            aria-hidden="true"
          />
          <span className="inline-flex items-center gap-2 px-2 py-1 text-[13px] font-semibold whitespace-nowrap">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{
                backgroundColor: "var(--accent)",
                boxShadow: "0 0 0 4px var(--accent-soft)",
              }}
              aria-hidden="true"
            />
            {end}
          </span>
        </div>
      </div>
    </div>
  );
}

/** Mini Diagram 01: Pipeline */
export function MiniPipelineDiagram({
  nodes,
}: {
  nodes: [string, string, string, string];
}) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-y-3 py-8 px-4">
      {nodes.map((item, i) => (
        <div key={i} className="flex items-center">
          <span
            className={`rounded-full px-3.5 py-2 text-[12.5px] font-medium whitespace-nowrap ${
              i === nodes.length - 1 ? "node-pill-active" : "node-pill"
            }`}
          >
            {item}
          </span>
          {i < nodes.length - 1 && (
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

/** Mini Diagram 02: Commercial Hub */
export function MiniBusinessHubDiagram({
  center,
  spokes,
}: {
  center: string;
  spokes: [string, string, string, string];
}) {
  return (
    <div className="relative mx-auto flex flex-col items-center justify-center gap-4 py-6 px-4">
      <div className="grid grid-cols-2 gap-3">
        {spokes.slice(0, 2).map((s, idx) => (
          <span
            key={idx}
            className="node-pill rounded-full px-4 py-2 text-[12.5px] font-medium text-center"
          >
            {s}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <span
          className="h-px w-8 border-t border-dashed"
          style={{ borderColor: "var(--connector)" }}
        />
        <span className="node-pill-active rounded-full px-5 py-2.5 text-[13px] font-semibold">
          {center}
        </span>
        <span
          className="h-px w-8 border-t border-dashed"
          style={{ borderColor: "var(--connector)" }}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        {spokes.slice(2).map((s, idx) => (
          <span
            key={idx}
            className="node-pill rounded-full px-4 py-2 text-[12.5px] font-medium text-center"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Mini Diagram 03: Three-Sided Tree */
export function MiniTreeDiagram({
  sources,
  target,
}: {
  sources: [string, string, string];
  target: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 py-6 px-4">
      <div className="flex flex-col gap-2.5">
        {sources.map((s, idx) => (
          <span
            key={idx}
            className="node-pill rounded-full px-4 py-2 text-[12.5px] font-medium text-center whitespace-nowrap"
          >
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
        <path
          d="M0 14 C22 14, 22 48, 44 48"
          stroke="var(--connector)"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
        <path
          d="M0 48 L44 48"
          stroke="var(--connector)"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
        <path
          d="M0 82 C22 82, 22 48, 44 48"
          stroke="var(--connector)"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
      </svg>
      <span
        className="sm:hidden h-5 border-l border-dashed"
        style={{ borderColor: "var(--connector)" }}
        aria-hidden="true"
      />
      <span className="node-pill-active rounded-full px-5 py-2.5 text-[13px] font-semibold whitespace-nowrap">
        {target}
      </span>
    </div>
  );
}
