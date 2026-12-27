import { motion } from 'framer-motion';

/* ── Compact AI Neural-Network Card Visual for GradTwin GenAI Internship ───── */
export function GradTwinNeuralVisual() {
  const nodes = [
    // Input layer
    { cx: 36, cy: 36, r: 5 },
    { cx: 36, cy: 76, r: 5 },
    { cx: 36, cy: 116, r: 5 },
    // Hidden attention layer 1
    { cx: 102, cy: 26, r: 6 },
    { cx: 102, cy: 60, r: 7 },
    { cx: 102, cy: 94, r: 6 },
    { cx: 102, cy: 128, r: 5 },
    // Hidden attention layer 2
    { cx: 174, cy: 42, r: 7 },
    { cx: 174, cy: 78, r: 8 },
    { cx: 174, cy: 114, r: 6 },
    // Output representation
    { cx: 242, cy: 58, r: 6 },
    { cx: 242, cy: 96, r: 6 },
  ];

  const edges: [number, number][] = [
    [0, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6],
    [3, 7], [4, 7], [4, 8], [5, 8], [5, 9], [6, 9],
    [7, 10], [8, 10], [8, 11], [9, 11],
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#398BFF]/30 bg-gradient-to-br from-[#0E1522]/90 via-[#090D16]/90 to-[#111C2E]/85 p-4">
      <div className="arch-grid-fine pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#398BFF]/22 blur-2xl"
      />

      <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#A9DCFF]">
        <span>GenAI · Neural Motif</span>
        <span className="inline-flex items-center gap-1.5 text-[#398BFF]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#A9DCFF]" />
          LLM Workflows
        </span>
      </div>

      <svg
        viewBox="0 0 280 152"
        className="relative z-10 mt-2 h-[126px] w-full"
        role="img"
        aria-label="Abstract Generative AI neural network visualization"
      >
        <defs>
          <linearGradient id="gt-edge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#398BFF" stopOpacity="0.25" />
            <stop offset="50%" stopColor="#A9DCFF" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#398BFF" stopOpacity="0.3" />
          </linearGradient>
          <radialGradient id="gt-node" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#E6F4FF" />
            <stop offset="55%" stopColor="#398BFF" />
            <stop offset="100%" stopColor="#162947" />
          </radialGradient>
        </defs>

        {/* Interconnected edges */}
        {edges.map(([a, b], i) => {
          const n1 = nodes[a];
          const n2 = nodes[b];
          return (
            <motion.line
              key={i}
              x1={n1.cx}
              y1={n1.cy}
              x2={n2.cx}
              y2={n2.cy}
              stroke="url(#gt-edge)"
              strokeWidth="1.25"
              initial={{ opacity: 0.35 }}
              animate={{ opacity: [0.3, 0.85, 0.3] }}
              transition={{
                duration: 2.8 + (i % 4) * 0.45,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: (i % 5) * 0.2,
              }}
            />
          );
        })}

        {/* Floating glass-metallic nodes */}
        {nodes.map((node, i) => (
          <g key={i}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r + 3.5}
              fill="#398BFF"
              fillOpacity={0.14}
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r}
              fill="url(#gt-node)"
              stroke="#A9DCFF"
              strokeOpacity={0.55}
              strokeWidth="0.9"
            />
          </g>
        ))}

        {/* Abstract token layer hint */}
        <g opacity="0.6" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#AAB4C2">
          <text x="16" y="144">INPUT</text>
          <text x="80" y="144">ATTENTION</text>
          <text x="155" y="144">CONTEXT</text>
          <text x="225" y="144">OUTPUT</text>
        </g>
      </svg>

      <div className="relative z-10 mt-1 border-t border-[#AAB4C2]/12 pt-2.5 text-center font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#A3ADBA]">
        Prompting · AI-Assisted Dev · Automation
      </div>
    </div>
  );
}
