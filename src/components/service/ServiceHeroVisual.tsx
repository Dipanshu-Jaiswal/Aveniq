import type { ServiceSlug } from '../../constants/servicePages';

interface ServiceHeroVisualProps {
  slug: ServiceSlug;
}

export default function ServiceHeroVisual({ slug }: ServiceHeroVisualProps) {
  return (
    <div
      className="relative grid aspect-[4/3] w-full place-items-center overflow-hidden rounded-[22px] border border-beige/20 bg-ink/55 p-6 shadow-soft backdrop-blur-[8px]"
      aria-hidden="true"
    >
      {slug === 'ai-solutions' ? (
        // AI: connected nodes passing data pulses
        <svg viewBox="0 0 320 220" className="h-full w-full max-w-[320px]" fill="none">
          <g stroke="#E8DCC4" strokeOpacity="0.28" strokeWidth="2">
            <line x1="60" y1="60" x2="160" y2="110" />
            <line x1="60" y1="160" x2="160" y2="110" />
            <line x1="160" y1="110" x2="260" y2="65" />
            <line x1="160" y1="110" x2="260" y2="155" />
            <line x1="60" y1="60" x2="160" y2="38" />
            <line x1="160" y1="38" x2="260" y2="65" />
          </g>
          {/* Travelling data pulses */}
          <path d="M60 60 L160 110 L260 65" stroke="#E8DCC4" strokeWidth="2.5" strokeLinecap="round" className="sh-ai-pulse-1" />
          <path d="M60 160 L160 110 L260 155" stroke="#0F6B66" strokeWidth="3" strokeLinecap="round" className="sh-ai-pulse-2" />
          {/* Nodes */}
          <circle cx="60" cy="60" r="10" fill="#173D32" stroke="#E8DCC4" strokeWidth="2.4" />
          <circle cx="60" cy="160" r="10" fill="#173D32" stroke="#E8DCC4" strokeWidth="2.4" />
          <circle cx="160" cy="38" r="8" fill="#0F6B66" stroke="#E8DCC4" strokeWidth="2" />
          <circle cx="160" cy="110" r="18" fill="#0F6B66" stroke="#E8DCC4" strokeWidth="2.8" className="sh-ai-core" />
          <circle cx="160" cy="110" r="6" fill="#E8DCC4" />
          <circle cx="260" cy="65" r="10" fill="#173D32" stroke="#E8DCC4" strokeWidth="2.4" />
          <circle cx="260" cy="155" r="10" fill="#173D32" stroke="#E8DCC4" strokeWidth="2.4" />
        </svg>
      ) : null}

      {slug === 'product-engineering' ? (
        // Product: blocks assembling into an app screen
        <svg viewBox="0 0 320 220" className="h-full w-full max-w-[320px]" fill="none">
          <rect x="46" y="24" width="228" height="172" rx="14" stroke="#E8DCC4" strokeOpacity="0.35" strokeWidth="2" />
          <rect x="64" y="42" width="192" height="22" rx="6" fill="#E8DCC4" fillOpacity="0.88" className="sh-prod-top" />
          <rect x="64" y="76" width="84" height="50" rx="8" fill="#0F6B66" stroke="#E8DCC4" strokeOpacity="0.4" strokeWidth="1.5" className="sh-prod-left" />
          <rect x="160" y="76" width="96" height="50" rx="8" fill="#E8DCC4" fillOpacity="0.22" stroke="#E8DCC4" strokeOpacity="0.5" strokeWidth="1.5" className="sh-prod-right" />
          <rect x="64" y="138" width="192" height="38" rx="8" fill="#E8DCC4" fillOpacity="0.16" stroke="#E8DCC4" strokeOpacity="0.45" strokeWidth="1.5" className="sh-prod-bottom" />
          <rect x="78" y="151" width="76" height="10" rx="5" fill="#E8DCC4" fillOpacity="0.7" className="sh-prod-bottom" />
        </svg>
      ) : null}

      {slug === 'web-platforms' ? (
        // Web: browser window building its layout
        <svg viewBox="0 0 320 220" className="h-full w-full max-w-[320px]" fill="none">
          <rect x="36" y="28" width="248" height="164" rx="14" fill="#173D32" stroke="#E8DCC4" strokeWidth="2.2" />
          <line x1="36" y1="58" x2="284" y2="58" stroke="#E8DCC4" strokeOpacity="0.35" strokeWidth="2" />
          <circle cx="56" cy="43" r="4" fill="#E8DCC4" fillOpacity="0.75" />
          <circle cx="71" cy="43" r="4" fill="#E8DCC4" fillOpacity="0.45" />
          <circle cx="86" cy="43" r="4" fill="#0F6B66" />
          <rect x="56" y="74" width="208" height="34" rx="7" fill="#E8DCC4" fillOpacity="0.86" className="sh-web-hero" />
          <rect x="56" y="120" width="62" height="54" rx="7" fill="#0F6B66" className="sh-web-col-1" />
          <rect x="129" y="120" width="62" height="54" rx="7" fill="#E8DCC4" fillOpacity="0.24" stroke="#E8DCC4" strokeOpacity="0.4" className="sh-web-col-2" />
          <rect x="202" y="120" width="62" height="54" rx="7" fill="#E8DCC4" fillOpacity="0.24" stroke="#E8DCC4" strokeOpacity="0.4" className="sh-web-col-3" />
        </svg>
      ) : null}

      {slug === 'cloud-devops' ? (
        // Cloud: pipeline from code to build to deploy
        <svg viewBox="0 0 320 220" className="h-full w-full max-w-[320px]" fill="none">
          <line x1="68" y1="110" x2="252" y2="110" stroke="#E8DCC4" strokeOpacity="0.3" strokeWidth="3" strokeLinecap="round" />
          <line x1="68" y1="110" x2="252" y2="110" stroke="#E8DCC4" strokeWidth="3.5" strokeLinecap="round" className="sh-cloud-line" />
          {/* Code */}
          <g className="sh-cloud-stage-1">
            <rect x="34" y="78" width="68" height="64" rx="14" fill="#173D32" stroke="#E8DCC4" strokeWidth="2.2" />
            <path d="M62 100l-9 10 9 10M74 100l9 10-9 10" stroke="#E8DCC4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="68" y="164" textAnchor="middle" fill="#E8DCC4" fontSize="12" fontFamily="JetBrains Mono, monospace">Code</text>
          </g>
          {/* Build */}
          <g className="sh-cloud-stage-2">
            <rect x="126" y="78" width="68" height="64" rx="14" fill="#0F6B66" stroke="#E8DCC4" strokeWidth="2.2" />
            <rect x="148" y="98" width="24" height="24" rx="5" stroke="#E8DCC4" strokeWidth="2.2" />
            <text x="160" y="164" textAnchor="middle" fill="#E8DCC4" fontSize="12" fontFamily="JetBrains Mono, monospace">Build</text>
          </g>
          {/* Deploy */}
          <g className="sh-cloud-stage-3">
            <rect x="218" y="78" width="68" height="64" rx="14" fill="#E8DCC4" stroke="#E8DCC4" strokeWidth="2.2" />
            <path d="M242 110l7 7 14-15" stroke="#173D32" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <text x="252" y="164" textAnchor="middle" fill="#E8DCC4" fontSize="12" fontFamily="JetBrains Mono, monospace">Deploy</text>
          </g>
        </svg>
      ) : null}

      {slug === 'consulting' ? (
        // Consulting: compass settling on a route
        <svg viewBox="0 0 320 220" className="h-full w-full max-w-[320px]" fill="none">
          {/* Route line */}
          <path d="M40 164 C110 156, 130 62, 278 58" stroke="#E8DCC4" strokeOpacity="0.45" strokeWidth="2.4" strokeDasharray="5 7" />
          <circle cx="40" cy="164" r="6" fill="#0F6B66" stroke="#E8DCC4" strokeWidth="2" />
          <circle cx="278" cy="58" r="7" fill="#E8DCC4" />
          {/* Compass */}
          <circle cx="160" cy="110" r="56" fill="#173D32" stroke="#E8DCC4" strokeWidth="2.5" />
          <circle cx="160" cy="110" r="44" stroke="#E8DCC4" strokeOpacity="0.25" strokeWidth="1.5" />
          <g className="sh-compass-needle">
            <path d="M160 66l11 44-11 44-11-44 11-44Z" fill="#0F6B66" stroke="#E8DCC4" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M160 66l11 44h-22l11-44Z" fill="#E8DCC4" />
            <circle cx="160" cy="110" r="5" fill="#173D32" stroke="#E8DCC4" strokeWidth="2" />
          </g>
        </svg>
      ) : null}
    </div>
  );
}
