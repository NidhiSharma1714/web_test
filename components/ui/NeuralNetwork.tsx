import { cn } from "@/lib/utils";

/**
 * Decorative neural-network illustration (pure SVG, no images to load).
 * Layers of nodes connected by gradient edges, with gently pulsing glows.
 */
const layers = [3, 5, 6, 5, 3];
const W = 520;
const H = 420;

function nodes() {
  return layers.map((count, li) => {
    const x = 50 + (li * (W - 100)) / (layers.length - 1);
    return Array.from({ length: count }, (_, ni) => ({ x, y: H / 2 + (ni - (count - 1) / 2) * 62 }));
  });
}

export function NeuralNetwork({ className }: { className?: string }) {
  const grid = nodes();
  const edges: { x1: number; y1: number; x2: number; y2: number; k: string }[] = [];
  grid.slice(0, -1).forEach((layer, li) =>
    layer.forEach((a, ai) => grid[li + 1].forEach((b, bi) => edges.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, k: `${li}-${ai}-${bi}` }))),
  );

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={cn("h-auto w-full", className)} role="presentation" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="nn-edge" x1="0" x2="1">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.55" />
        </linearGradient>
        <radialGradient id="nn-node">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#a5b4fc" />
          <stop offset="100%" stopColor="#6366f1" />
        </radialGradient>
        <filter id="nn-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <g stroke="url(#nn-edge)" strokeWidth="0.8" opacity="0.6">
        {edges.map((e) => (
          <line key={e.k} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} />
        ))}
      </g>
      {grid.flat().map((n, i) => (
        <g key={i}>
          <circle
            cx={n.x}
            cy={n.y}
            r="14"
            fill="#8b5cf6"
            filter="url(#nn-glow)"
            className="animate-pulse-glow"
            style={{ animationDelay: `${(i % 7) * 0.45}s` }}
          />
          <circle cx={n.x} cy={n.y} r="7" fill="url(#nn-node)" />
        </g>
      ))}
    </svg>
  );
}

/** Soft blurred colour blobs for dark section backgrounds. */
export function GradientOrbs({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-brand-blue/30 blur-[120px]" />
      <div className="absolute -right-24 top-1/3 h-[26rem] w-[26rem] rounded-full bg-brand-violet/30 blur-[120px]" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-brand-cyan/10 blur-[100px]" />
    </div>
  );
}
