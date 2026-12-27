import type { ArchitectureEdge, ArchitectureNode } from "@/data/projects";

const LAYER_STYLES: Record<ArchitectureNode["layer"], { fill: string; stroke: string; text: string; sub: string }> = {
  client: { fill: "#F7F3E9", stroke: "#171717", text: "#171717", sub: "#6E6C67" },
  core: { fill: "#2455C5", stroke: "#171717", text: "#F7F3E9", sub: "#EFE6D6" },
  data: { fill: "#174D3C", stroke: "#171717", text: "#F7F3E9", sub: "#EFE6D6" },
  external: { fill: "#E85B50", stroke: "#171717", text: "#F7F3E9", sub: "#F7F3E9" },
};

export function ArchitectureDiagram({
  nodes,
  edges,
}: {
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
}) {
  const count = nodes.length;
  const cols = Math.min(count, 3);
  const rows = Math.ceil(count / cols);
  const nodeW = 196;
  const nodeH = 74;
  const gapX = 54;
  const gapY = 58;
  const padX = 28;
  const padY = 28;

  const width = padX * 2 + cols * nodeW + (cols - 1) * gapX;
  const height = padY * 2 + rows * nodeH + (rows - 1) * gapY + 26;

  const positions = new Map<string, { x: number; y: number; cx: number; cy: number }>();
  nodes.forEach((n, idx) => {
    const r = Math.floor(idx / cols);
    const c = idx % cols;
    const x = padX + c * (nodeW + gapX);
    const y = padY + r * (nodeH + gapY);
    positions.set(n.id, { x, y, cx: x + nodeW / 2, cy: y + nodeH / 2 });
  });

  return (
    <div className="bg-cream border-1.5 border-ink p-3 overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full min-w-[460px] h-auto"
        role="img"
        aria-label="System architecture diagram"
      >
        <defs>
          <marker
            id="arch-arrow"
            markerWidth="8"
            markerHeight="8"
            refX="7"
            refY="4"
            orient="auto"
          >
            <path d="M0,0 L8,4 L0,8 Z" fill="#171717" />
          </marker>
        </defs>

        {/* Edges */}
        {edges.map((edge, idx) => {
          const from = positions.get(edge.from);
          const to = positions.get(edge.to);
          if (!from || !to) return null;
          const midX = (from.cx + to.cx) / 2;
          const midY = (from.cy + to.cy) / 2;
          return (
            <g key={`${edge.from}-${edge.to}-${idx}`}>
              <line
                x1={from.cx}
                y1={from.cy}
                x2={to.cx}
                y2={to.cy}
                stroke="#171717"
                strokeWidth="2"
                strokeDasharray="5 4"
                markerEnd="url(#arch-arrow)"
              />
              {edge.label && (
                <g transform={`translate(${midX}, ${midY})`}>
                  <rect
                    x="-34"
                    y="-10"
                    width="68"
                    height="18"
                    rx="3"
                    fill="#EFE6D6"
                    stroke="#171717"
                    strokeWidth="1"
                  />
                  <text
                    textAnchor="middle"
                    y="3"
                    fontFamily="monospace"
                    fontSize="9.5"
                    fontWeight="700"
                    fill="#171717"
                  >
                    {edge.label}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map((node) => {
          const pos = positions.get(node.id);
          if (!pos) return null;
          const style = LAYER_STYLES[node.layer];
          return (
            <g key={node.id} transform={`translate(${pos.x}, ${pos.y})`}>
              <rect
                x="4"
                y="4"
                width={nodeW}
                height={nodeH}
                rx="4"
                fill="#171717"
                opacity="0.18"
              />
              <rect
                width={nodeW}
                height={nodeH}
                rx="4"
                fill={style.fill}
                stroke={style.stroke}
                strokeWidth="2"
              />
              <text
                x="14"
                y="32"
                fontFamily="sans-serif"
                fontSize="13.5"
                fontWeight="700"
                fill={style.text}
              >
                {node.label}
              </text>
              <text
                x="14"
                y="54"
                fontFamily="monospace"
                fontSize="10.5"
                fill={style.sub}
              >
                {node.sublabel}
              </text>
            </g>
          );
        })}

        {/* Legend */}
        <g transform={`translate(${padX}, ${height - 14})`} fontFamily="monospace" fontSize="10" fill="#171717">
          <rect x="0" y="-9" width="10" height="10" fill="#F7F3E9" stroke="#171717" />
          <text x="15" y="0">CLIENT</text>
          <rect x="78" y="-9" width="10" height="10" fill="#2455C5" stroke="#171717" />
          <text x="93" y="0">CORE / LOGIC</text>
          <rect x="188" y="-9" width="10" height="10" fill="#174D3C" stroke="#171717" />
          <text x="203" y="0">DATA STORE</text>
          <rect x="292" y="-9" width="10" height="10" fill="#E85B50" stroke="#171717" />
          <text x="307" y="0">EXTERNAL</text>
        </g>
      </svg>
    </div>
  );
}
