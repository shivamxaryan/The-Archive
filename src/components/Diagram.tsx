import type { DiagramNode, Project } from "@/content";

const HALF_W = 48;
const HALF_H = 20;
const x = (n: DiagramNode) => 60 + n.col * 122;
const y = (n: DiagramNode) => 36 + n.row * 78;

/** Right-angled line from the edge of one box to the edge of another. */
function route(from: DiagramNode, to: DiagramNode) {
  if (from.col === to.col) {
    const dir = Math.sign(y(to) - y(from));
    return `M${x(from)} ${y(from) + dir * HALF_H}V${y(to) - dir * HALF_H}`;
  }
  const dir = Math.sign(x(to) - x(from));
  const start = x(from) + dir * HALF_W;
  const end = x(to) - dir * HALF_W;
  if (from.row === to.row) return `M${start} ${y(from)}H${end}`;
  // Turn in the gap just before the target box.
  return `M${start} ${y(from)}H${end - dir * 13}V${y(to)}H${end}`;
}

export function Diagram({ title, nodes, edges }: Pick<Project, "title" | "nodes" | "edges">) {
  const height = 72 + Math.max(...nodes.map((n) => n.row)) * 78;
  const label = edges.map(([a, b]) => `${nodes[a].label} to ${nodes[b].label}`).join(", ");

  return (
    <svg className="diagram" viewBox={`0 0 364 ${height}`} role="img" aria-label={`${title}: ${label}`}>
      {edges.map(([a, b], i) => {
        const d = route(nodes[a], nodes[b]);
        return (
          <g key={d}>
            <path className="edge" d={d} />
            <circle className="pulse" r="3.5">
              <animateMotion path={d} dur="1.8s" begin={`${i * 0.45}s`} repeatCount="indefinite" />
            </circle>
          </g>
        );
      })}
      {nodes.map((n) => (
        <g key={n.label} className={n.key ? "node key" : "node"}>
          <rect x={x(n) - HALF_W} y={y(n) - HALF_H} width={HALF_W * 2} height={HALF_H * 2} rx="7" />
          <text x={x(n)} y={y(n) + 4.5}>{n.label}</text>
        </g>
      ))}
    </svg>
  );
}
