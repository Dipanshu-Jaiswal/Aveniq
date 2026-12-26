import { useRef, useState } from 'react';
import { useInViewport } from '../../hooks/useInViewport';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  status: 'ok' | 'review';
  note: string;
}

const NODES: ArchNode[] = [
  { id: 'web', label: 'Web app', sublabel: 'Client UI', x: 100, y: 80, status: 'ok', note: 'Lazy-load heavy views and keep bundles lean.' },
  { id: 'mobile', label: 'Mobile app', sublabel: 'iOS / Android', x: 100, y: 200, status: 'ok', note: 'Handle offline retries and clear error states.' },
  { id: 'api', label: 'API', sublabel: 'Gateway & logic', x: 310, y: 140, status: 'review', note: 'Add caching and rate limits on busy routes.' },
  { id: 'auth', label: 'Auth', sublabel: 'Identity & roles', x: 520, y: 58, status: 'review', note: 'Check access control and role boundaries.' },
  { id: 'db', label: 'Database', sublabel: 'Core records', x: 520, y: 140, status: 'ok', note: 'Add indexes and schedule regular backups.' },
  { id: 'storage', label: 'Cloud storage', sublabel: 'Files & media', x: 520, y: 222, status: 'ok', note: 'Keep buckets private with signed URLs.' },
];

const EDGES: [string, string][] = [
  ['web', 'api'],
  ['mobile', 'api'],
  ['api', 'auth'],
  ['api', 'db'],
  ['api', 'storage'],
];

const NODE_MAP = Object.fromEntries(NODES.map((n) => [n.id, n]));

export default function ArchitectureScanDiagram() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInViewport(wrapRef, { threshold: 0.12 });
  const inViewOnce = useInViewport(wrapRef, { threshold: 0.12, once: true });
  const reducedMotion = usePrefersReducedMotion();

  const [selectedId, setSelectedId] = useState<string>('api');

  const animateEnter = inViewOnce && !reducedMotion;
  const runLoops = inView && !reducedMotion;

  const activeNode = NODE_MAP[selectedId] ?? NODES[2];
  const isEdgeHighlighted = (a: string, b: string) => a === selectedId || b === selectedId;

  return (
    <div
      ref={wrapRef}
      className="grid gap-4 rounded-[26px] border border-ink/14 bg-sand p-5 shadow-soft sm:p-7"
    >
      {/* Top bar with clear "Example review" label */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-teal/25 bg-beige/75 px-3 py-1 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-deep-green">
          <span className={`h-2 w-2 rounded-full bg-teal ${runLoops ? 'live-dot-anim' : ''}`} />
          Example review
        </span>
        <span className="font-mono text-[0.7rem] text-ink/55">
          Hover or tap a node to inspect
        </span>
      </div>

      {/* Desktop interactive SVG architecture diagram */}
      <div className="relative hidden overflow-hidden rounded-[20px] border border-deep-green/12 bg-beige/40 p-3 sm:block">
        <svg viewBox="0 0 640 280" className="h-auto w-full" fill="none" role="img" aria-label="Example system architecture diagram with Web app, Mobile app, API, Auth, Database, and Cloud storage">
          <defs>
            <linearGradient id="ar-beam-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0F6B66" stopOpacity="0" />
              <stop offset="50%" stopColor="#0F6B66" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#0F6B66" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Connecting lines + data pulses */}
          {EDGES.map(([fromId, toId], idx) => {
            const a = NODE_MAP[fromId];
            const b = NODE_MAP[toId];
            const highlighted = isEdgeHighlighted(fromId, toId);
            const x1 = a.x + 68;
            const x2 = b.x - 68;
            const mx = (x1 + x2) / 2;
            const d = `M ${x1} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${x2} ${b.y}`;
            return (
              <g key={`${fromId}-${toId}`}>
                <path
                  d={d}
                  stroke={highlighted ? '#0F6B66' : '#0F2A2E'}
                  strokeOpacity={highlighted ? 0.85 : 0.22}
                  strokeWidth={highlighted ? 2.6 : 1.8}
                  strokeLinecap="round"
                  className={animateEnter ? 'ar-edge-draw' : ''}
                  style={{
                    transition: 'stroke 200ms ease, stroke-opacity 200ms ease',
                    animationDelay: animateEnter ? `${420 + idx * 80}ms` : undefined,
                  }}
                />
                {runLoops && (
                  <path
                    d={d}
                    stroke="#0F6B66"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    className="ar-data-pulse"
                    style={{ animationDelay: `${idx * 0.35}s` }}
                  />
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {NODES.map((node, idx) => {
            const isSelected = node.id === selectedId;
            const isConnected = EDGES.some(
              ([a, b]) => (a === selectedId && b === node.id) || (b === selectedId && a === node.id)
            );
            const dimmed = !isSelected && !isConnected;
            const badgeColor = node.status === 'review' ? '#173D32' : '#0F6B66';

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.label}: ${node.note}`}
                onMouseEnter={() => setSelectedId(node.id)}
                onFocus={() => setSelectedId(node.id)}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                className={`cursor-pointer outline-none ${animateEnter ? 'ar-node-pop' : ''}`}
                style={{
                  transformOrigin: `${node.x}px ${node.y}px`,
                  animationDelay: animateEnter ? `${idx * 85}ms` : undefined,
                  opacity: dimmed ? 0.58 : 1,
                  transition: 'opacity 200ms ease',
                }}
              >
                <rect
                  x={node.x - 68}
                  y={node.y - 28}
                  width="136"
                  height="56"
                  rx="14"
                  fill={isSelected ? '#173D32' : '#F5EEDF'}
                  stroke={isSelected ? '#0F6B66' : '#173D32'}
                  strokeOpacity={isSelected ? 1 : 0.25}
                  strokeWidth={isSelected ? 2.4 : 1.5}
                />
                <text
                  x={node.x - 52}
                  y={node.y - 3}
                  fill={isSelected ? '#F5EEDF' : '#173D32'}
                  fontSize="12.5"
                  fontWeight="700"
                >
                  {node.label}
                </text>
                <text
                  x={node.x - 52}
                  y={node.y + 13}
                  fill={isSelected ? '#E8DCC4' : '#0F2A2E'}
                  fillOpacity={isSelected ? 0.85 : 0.58}
                  fontSize="10"
                >
                  {node.sublabel}
                </text>

                {/* Status tick or review marker */}
                <g className={animateEnter ? 'ar-marker-pop' : ''} style={{ transformOrigin: `${node.x + 56}px ${node.y - 20}px`, animationDelay: animateEnter ? `${750 + idx * 110}ms` : undefined }}>
                  <circle cx={node.x + 56} cy={node.y - 20} r="10" fill={badgeColor} stroke="#F5EEDF" strokeWidth="2" />
                  {node.status === 'ok' ? (
                    <path d={`M ${node.x + 52} ${node.y - 20}l2.6 2.6 5.2-5.2`} stroke="#E8DCC4" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                  ) : (
                    <text x={node.x + 56} y={node.y - 16} textAnchor="middle" fill="#E8DCC4" fontSize="11" fontWeight="700">!</text>
                  )}
                </g>
              </g>
            );
          })}

          {/* Soft scanner beam sweeping across */}
          {runLoops && (
            <rect
              x="0"
              y="0"
              width="120"
              height="280"
              fill="url(#ar-beam-grad)"
              className="ar-scan-beam pointer-events-none"
            />
          )}
        </svg>
      </div>

      {/* Mobile vertical architecture diagram */}
      <ol className="relative m-0 grid list-none gap-2.5 p-0 pl-6 sm:hidden">
        <span aria-hidden="true" className="absolute bottom-5 left-2 top-5 w-[2px] rounded-full bg-teal/35" />
        {NODES.map((node) => {
          const isSelected = node.id === selectedId;
          return (
            <li key={node.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[21px] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-sand ${
                  node.status === 'review' ? 'bg-deep-green' : 'bg-teal'
                }`}
              />
              <button
                type="button"
                onClick={() => setSelectedId(node.id)}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${
                  isSelected
                    ? 'border-teal bg-deep-green text-sand'
                    : 'border-ink/14 bg-beige/55 text-deep-green'
                }`}
              >
                <div className="grid">
                  <span className="text-[0.95rem] font-bold">{node.label}</span>
                  <span className={`text-[0.76rem] ${isSelected ? 'text-beige/80' : 'text-ink/60'}`}>
                    {node.sublabel}
                  </span>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.06em] ${
                    node.status === 'review'
                      ? isSelected
                        ? 'bg-beige text-deep-green'
                        : 'bg-deep-green text-beige'
                      : isSelected
                        ? 'bg-teal text-sand'
                        : 'bg-teal/15 text-teal'
                  }`}
                >
                  {node.status === 'review' ? 'Review' : 'OK'}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* Active node review note bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-teal/25 bg-beige/65 px-4 py-3"
        aria-live="polite"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`rounded-full px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.08em] ${
              activeNode.status === 'review'
                ? 'bg-deep-green text-beige'
                : 'bg-teal text-sand'
            }`}
          >
            {activeNode.status === 'review' ? 'Review' : 'Checked'}
          </span>
          <strong className="text-[0.94rem] text-deep-green">{activeNode.label}:</strong>
          <span className="text-[0.92rem] text-ink/80">{activeNode.note}</span>
        </div>
      </div>
    </div>
  );
}
