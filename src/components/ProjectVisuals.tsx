import { lazy, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, BarChart2, Layers, ShieldAlert, ShieldCheck, Store, TrendingUp } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import type { MarketplaceRoleFocus } from './three/LocalePowerScene';

const LocalePowerScene = lazy(() =>
  import('./three/LocalePowerScene').then((mod) => ({ default: mod.LocalePowerScene }))
);

/* ── Conceptual Medical AI / Grad-CAM Visualizer (Project 01) ──────────────── */
export function MedicalAIVisual() {
  const [backbone, setBackbone] = useState<'ensemble' | 'xception' | 'resnet50' | 'efficientnet'>('ensemble');
  const [heatOpacity, setHeatOpacity] = useState(72);
  const [klGrade, setKlGrade] = useState(2);

  const backboneMap = {
    ensemble: { label: 'Ensemble Fusion', cx: 150, cy: 118, r: 54 },
    xception: { label: 'Xception', cx: 136, cy: 112, r: 44 },
    resnet50: { label: 'ResNet50', cx: 162, cy: 122, r: 48 },
    efficientnet: { label: 'EfficientNetV2S', cx: 148, cy: 110, r: 42 },
  };

  const activeMap = backboneMap[backbone];

  return (
    <div className="relative flex h-full flex-col justify-between rounded-2xl border border-[#AAB4C2]/15 bg-[#0A0E16] p-4 sm:p-5">
      {/* Top Diagnostic Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#AAB4C2]/10 pb-3">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-[#398BFF]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A9DCFF]">
            Grad-CAM Explainability Preview
          </span>
        </div>
        <span className="rounded-md border border-[#398BFF]/30 bg-[#398BFF]/12 px-2 py-0.5 font-mono text-[10px] text-[#A9DCFF]">
          {activeMap.label}
        </span>
      </div>

      {/* Stylized Joint Contour + Procedural Heatmap SVG */}
      <div className="relative my-4 overflow-hidden rounded-xl border border-[#AAB4C2]/12 bg-[#06090F]">
        <div className="arch-grid-fine pointer-events-none absolute inset-0 opacity-35" />

        <svg
          viewBox="0 0 300 220"
          className="relative z-10 h-[220px] w-full sm:h-[245px]"
          role="img"
          aria-label="Conceptual stylized knee joint wireframe with interactive Grad-CAM attention heatmap overlay"
        >
          <defs>
            <radialGradient id="gradcam-core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF5F56" stopOpacity="0.95" />
              <stop offset="32%" stopColor="#FFBD2E" stopOpacity="0.72" />
              <stop offset="64%" stopColor="#398BFF" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#090B10" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="bone-metal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#CBD5E1" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#64748B" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#1E293B" stopOpacity="0.4" />
            </linearGradient>
            <filter id="soft-blur" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="8" />
            </filter>
          </defs>

          {/* Subtle scanning crosshairs */}
          <line x1="150" y1="10" x2="150" y2="210" stroke="#398BFF" strokeOpacity="0.14" strokeDasharray="3 4" />
          <line x1="20" y1="114" x2="280" y2="114" stroke="#398BFF" strokeOpacity="0.14" strokeDasharray="3 4" />

          {/* Abstract upper femur silhouette (wireframe-styled, non-photographic) */}
          <path
            d="M112 16 C114 50, 108 74, 98 92 C93 102, 104 109, 122 106 C135 104, 142 100, 150 100 C158 100, 165 104, 178 106 C196 109, 207 102, 202 92 C192 74, 186 50, 188 16"
            fill="url(#bone-metal)"
            stroke="#A9DCFF"
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />

          {/* Abstract lower tibia plateau silhouette */}
          <path
            d="M96 130 C92 138, 102 146, 114 148 L116 206 M204 130 C208 138, 198 146, 186 148 L184 206 M96 130 C118 122, 182 122, 204 130"
            fill="url(#bone-metal)"
            stroke="#A9DCFF"
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />

          {/* Joint Space Analytical Bracket */}
          <g opacity="0.72">
            <line x1="78" y1="106" x2="78" y2="126" stroke="#398BFF" strokeWidth="1.5" />
            <line x1="72" y1="106" x2="84" y2="106" stroke="#398BFF" strokeWidth="1.2" />
            <line x1="72" y1="126" x2="84" y2="126" stroke="#398BFF" strokeWidth="1.2" />
            <text x="20" y="119" fill="#A9DCFF" fontSize="9" fontFamily="JetBrains Mono, monospace">
              JOINT GAP
            </text>
          </g>

          {/* Interactive Grad-CAM Attention Heatmap */}
          <motion.circle
            cx={activeMap.cx}
            cy={activeMap.cy}
            r={activeMap.r}
            initial={{ cx: activeMap.cx, cy: activeMap.cy, r: activeMap.r }}
            animate={{ cx: activeMap.cx, cy: activeMap.cy, r: activeMap.r }}
            transition={{ type: 'spring', stiffness: 160, damping: 20 }}
            fill="url(#gradcam-core)"
            filter="url(#soft-blur)"
            style={{ opacity: heatOpacity / 100 }}
          />
          <motion.circle
            cx={activeMap.cx}
            cy={activeMap.cy}
            r={activeMap.r * 0.52}
            initial={{ cx: activeMap.cx, cy: activeMap.cy, r: activeMap.r * 0.52 }}
            animate={{ cx: activeMap.cx, cy: activeMap.cy, r: activeMap.r * 0.52 }}
            transition={{ type: 'spring', stiffness: 160, damping: 20 }}
            fill="none"
            stroke="#A9DCFF"
            strokeOpacity="0.45"
            strokeDasharray="4 4"
            strokeWidth="1"
          />

          {/* Right telemetry labels */}
          <text x="220" y="42" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono, monospace">
            MODEL: 3x ENS
          </text>
          <text x="220" y="56" fill="#A9DCFF" fontSize="9" fontFamily="JetBrains Mono, monospace">
            ACC: 85.89%
          </text>
          <text x="220" y="70" fill="#398BFF" fontSize="9" fontFamily="JetBrains Mono, monospace">
            AUC: 0.97
          </text>
          <text x="220" y="190" fill="#AAB4C2" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            KL GRADE: {klGrade}
          </text>
        </svg>

        {/* Animated scanline */}
        <motion.div
          animate={{ y: ['0%', '220px', '0%'] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#398BFF]/60 to-transparent"
        />
      </div>

      {/* Interactive Controls */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(['ensemble', 'xception', 'resnet50', 'efficientnet'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setBackbone(key)}
              className={`rounded-lg px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                backbone === key
                  ? 'border border-[#398BFF]/60 bg-[#398BFF]/20 text-[#A9DCFF]'
                  : 'border border-[#AAB4C2]/15 bg-[#11151D] text-[#A3ADBA] hover:text-[#F5F7FA]'
              }`}
            >
              {key === 'efficientnet' ? 'EffNetV2S' : key}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <label htmlFor="gradcam-opacity" className="font-mono text-[10px] uppercase text-[#A3ADBA]">
              Heatmap
            </label>
            <input
              id="gradcam-opacity"
              type="range"
              min={15}
              max={100}
              value={heatOpacity}
              onChange={(e) => setHeatOpacity(Number(e.target.value))}
              className="h-1 w-24 accent-[#398BFF]"
            />
          </div>

          <div className="flex items-center gap-1">
            <span className="mr-1 font-mono text-[10px] uppercase text-[#A3ADBA]">KL:</span>
            {[0, 1, 2, 3, 4].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setKlGrade(g)}
                aria-label={`Conceptual KL Grade ${g}`}
                className={`h-6 w-6 rounded-md font-mono text-[10px] transition-colors ${
                  klGrade === g
                    ? 'bg-[#398BFF] text-[#F5F7FA]'
                    : 'bg-[#181E28] text-[#A3ADBA] hover:text-[#F5F7FA]'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <p className="flex items-center gap-1.5 font-mono text-[10px] text-[#A3ADBA]/80">
          <ShieldAlert className="h-3 w-3 shrink-0 text-[#398BFF]" />
          Conceptual visual only — not a real medical scan or diagnostic output.
        </p>
      </div>
    </div>
  );
}

/* ── Conceptual Data Analytics Dashboard (Project 02) ──────────────────────── */
export function AnalyticsVisual() {
  const [view, setView] = useState<'distribution' | 'trend' | 'efficiency'>('distribution');

  // Purely illustrative bar heights for UI visual layout (explicitly labeled conceptual)
  const bars =
    view === 'distribution'
      ? [38, 62, 84, 72, 91, 56, 78]
      : view === 'trend'
      ? [44, 52, 60, 68, 76, 82, 89]
      : [100, 92, 86, 80, 75, 75, 75];

  const labels =
    view === 'efficiency'
      ? ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7']
      : ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7'];

  return (
    <div className="relative flex h-full flex-col justify-between rounded-2xl border border-[#AAB4C2]/15 bg-[#0A0E16] p-4 sm:p-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#AAB4C2]/10 pb-3">
        <div className="flex items-center gap-2">
          <BarChart2 className="h-4 w-4 text-[#398BFF]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A9DCFF]">
            Analytics Interface Preview
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-md border border-[#398BFF]/30 bg-[#398BFF]/12 px-2 py-0.5 font-mono text-[10px] text-[#A9DCFF]">
          <TrendingUp className="h-3 w-3" />
          -25% Review Time
        </span>
      </div>

      {/* Isometric Perspective Bars Area */}
      <div className="relative my-4 overflow-hidden rounded-xl border border-[#AAB4C2]/12 bg-[#06090F] p-5">
        <div className="arch-grid-fine pointer-events-none absolute inset-0 opacity-35" />

        <div className="relative z-10 flex h-[196px] items-end justify-between gap-2.5 sm:gap-4 px-2 pb-2 pt-8">
          {bars.map((height, idx) => (
            <div key={idx} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
              <div className="relative flex h-full w-full items-end justify-center">
                <motion.div
                  initial={false}
                  animate={{ height: `${height}%` }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: idx * 0.04 }}
                  className="relative w-full max-w-[34px] rounded-t-lg border border-[#A9DCFF]/35 bg-gradient-to-t from-[#13284A] via-[#2B6ED8] to-[#74B5FF]"
                  style={{
                    boxShadow: '0 -8px 24px -6px rgba(57,139,255,0.45)',
                    transform: 'perspective(300px) rotateX(8deg)',
                  }}
                >
                  <span className="absolute inset-x-0 top-0 h-1 rounded-t-lg bg-[#A9DCFF]/80" />
                </motion.div>
              </div>
              <span className="font-mono text-[10px] text-[#A3ADBA]">{labels[idx]}</span>
            </div>
          ))}
        </div>

        {/* Floating metric summary strip */}
        <div className="relative z-10 mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#AAB4C2]/10 pt-3 font-mono text-[10px] text-[#A3ADBA]">
          <span>
            RECORDS: <strong className="text-[#F5F7FA]">500+</strong>
          </span>
          <span>
            STACK: <strong className="text-[#A9DCFF]">Pandas · NumPy · Seaborn</strong>
          </span>
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'distribution', label: 'Distribution' },
            { id: 'trend', label: 'Trend Pattern' },
            { id: 'efficiency', label: 'Review Time' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setView(tab.id as typeof view)}
              className={`rounded-lg px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                view === tab.id
                  ? 'border border-[#398BFF]/60 bg-[#398BFF]/20 text-[#A9DCFF]'
                  : 'border border-[#AAB4C2]/15 bg-[#11151D] text-[#A3ADBA] hover:text-[#F5F7FA]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <p className="flex items-center gap-1.5 font-mono text-[10px] text-[#A3ADBA]/80">
          <Layers className="h-3 w-3 shrink-0 text-[#398BFF]" />
          Illustrative layout graphic — not actual student data records.
        </p>
      </div>
    </div>
  );
}

/* ── Conceptual 3D Hyperlocal Marketplace Visual (Project 03: localEpower) ─── */
const ROLE_INFO: Record<MarketplaceRoleFocus, { label: string; detail: string }> = {
  all: {
    label: 'All 4 Roles',
    detail: 'Customer · Vendor · Delivery Partner · Administrator network',
  },
  customer: {
    label: 'Customer',
    detail: 'Store discovery, browsing, cart & order management',
  },
  vendor: {
    label: 'Vendor (Admin Approval)',
    detail: 'Store, product, inventory & order processing',
  },
  delivery: {
    label: 'Delivery Partner (Admin Approval)',
    detail: 'Delivery workflows, status updates & coordination',
  },
  admin: {
    label: 'Administrator',
    detail: 'Vendor/partner approval, RBAC & platform management',
  },
};

export function LocalePowerVisual() {
  const [focus, setFocus] = useState<MarketplaceRoleFocus>('all');
  const { ref, hasBeenInView } = useInView();

  return (
    <div className="relative flex h-full flex-col justify-between rounded-2xl border border-[#AAB4C2]/15 bg-[#0A0E16] p-4 sm:p-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#AAB4C2]/10 pb-3">
        <div className="flex items-center gap-2">
          <Store className="h-4 w-4 text-[#398BFF]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A9DCFF]">
            Hyperlocal 3D Network
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-md border border-[#398BFF]/30 bg-[#398BFF]/12 px-2 py-0.5 font-mono text-[10px] text-[#A9DCFF]">
          <ShieldCheck className="h-3 w-3" />
          4-Role Architecture
        </span>
      </div>

      {/* 3D City & Delivery Diorama */}
      <div
        ref={ref}
        className="relative my-4 h-[230px] overflow-hidden rounded-xl border border-[#AAB4C2]/12 bg-[#06090F] sm:h-[260px]"
      >
        <div className="arch-grid-fine pointer-events-none absolute inset-0 opacity-30" />
        {hasBeenInView && (
          <Suspense
            fallback={
              <div className="flex h-full items-center justify-center">
                <div className="h-28 w-28 animate-pulse rounded-2xl border border-[#398BFF]/30 bg-[#398BFF]/10" />
              </div>
            }
          >
            <LocalePowerScene focus={focus} />
          </Suspense>
        )}

        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-lg border border-[#AAB4C2]/12 bg-[#090B10]/80 px-3 py-1.5 backdrop-blur-md">
          <span className="font-mono text-[10px] text-[#A9DCFF]">{ROLE_INFO[focus].label}</span>
          <span className="hidden truncate font-mono text-[9.5px] text-[#A3ADBA] sm:inline">
            {ROLE_INFO[focus].detail}
          </span>
        </div>
      </div>

      {/* Interactive Role Switcher */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'customer', label: 'Customer' },
              { id: 'vendor', label: 'Vendor' },
              { id: 'delivery', label: 'Delivery' },
              { id: 'admin', label: 'Admin' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFocus(tab.id)}
              className={`rounded-lg px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                focus === tab.id
                  ? 'border border-[#398BFF]/60 bg-[#398BFF]/20 text-[#A9DCFF]'
                  : 'border border-[#AAB4C2]/15 bg-[#11151D] text-[#A3ADBA] hover:text-[#F5F7FA]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <p className="flex items-center gap-1.5 font-mono text-[10px] text-[#A3ADBA]/80">
          <ShieldAlert className="h-3 w-3 shrink-0 text-[#398BFF]" />
          Conceptual 3D visual — location-based store discovery is planned, not claimed as live.
        </p>
      </div>
    </div>
  );
}
