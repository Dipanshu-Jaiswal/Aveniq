const NODES = [
  { x: 90, y: 80, title: 'Documents', sub: 'PDFs · SOPs · Docs', fill: '#F5EEDF', stroke: '#173D32', text: '#0F2A2E' },
  { x: 295, y: 80, title: 'Chunk & Embed', sub: 'Split & vectorize', fill: '#E8DCC4', stroke: '#173D32', text: '#0F2A2E' },
  { x: 500, y: 80, title: 'Vector Index', sub: 'Role-scoped store', fill: '#173D32', stroke: '#173D32', text: '#F5EEDF' },
  { x: 90, y: 210, title: 'User Query', sub: 'Question + role', fill: '#F5EEDF', stroke: '#0F6B66', text: '#0F2A2E' },
  { x: 295, y: 210, title: 'Retrieve', sub: 'Top matching chunks', fill: '#0F6B66', stroke: '#0F6B66', text: '#F5EEDF' },
  { x: 500, y: 210, title: 'LLM + Citations', sub: 'Grounded answer', fill: '#173D32', stroke: '#173D32', text: '#F5EEDF' },
  { x: 705, y: 145, title: 'Review & Reply', sub: 'Verified output', fill: '#0F6B66', stroke: '#173D32', text: '#F5EEDF' },
];

export default function RagFlowDiagram() {
  return (
    <div className="overflow-x-auto rounded-[28px] border border-ink/14 bg-sand p-5 shadow-soft sm:p-8">
      <svg
        viewBox="0 0 800 290"
        className="mx-auto block h-auto w-full min-w-[620px] max-w-[880px]"
        role="img"
        aria-label="Diagram showing how a RAG system flows from Documents, Chunk and Embed, and Vector Index to User Query, Retrieve, LLM with Citations, and Review and Reply."
      >
        {/* Base connector paths */}
        <g fill="none" stroke="#173D32" strokeOpacity="0.2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M168 80 H217" />
          <path d="M373 80 H422" />
          <path d="M500 114 V145 H295 V176" />
          <path d="M168 210 H217" />
          <path d="M373 210 H422" />
          <path d="M578 210 H604 V145 H627" />
        </g>

        {/* Flowing animated connector lines */}
        <g fill="none" stroke="#0F6B66" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M168 80 H217" className="rag-flow-line" />
          <path d="M373 80 H422" className="rag-flow-line rag-delay-1" />
          <path d="M500 114 V145 H295 V176" className="rag-flow-line rag-delay-2" />
          <path d="M168 210 H217" className="rag-flow-line rag-delay-1" />
          <path d="M373 210 H422" className="rag-flow-line rag-delay-2" />
          <path d="M578 210 H604 V145 H627" className="rag-flow-line rag-delay-3" />
        </g>

        {/* Node cards */}
        {NODES.map((node) => (
          <g key={node.title} transform={`translate(${node.x - 78}, ${node.y - 34})`}>
            <rect
              width="156"
              height="68"
              rx="14"
              fill={node.fill}
              stroke={node.stroke}
              strokeWidth="1.8"
            />
            <text
              x="78"
              y="30"
              textAnchor="middle"
              fill={node.text}
              fontFamily="Sora, sans-serif"
              fontSize="13.5"
              fontWeight="600"
            >
              {node.title}
            </text>
            <text
              x="78"
              y="49"
              textAnchor="middle"
              fill={node.text}
              fillOpacity="0.72"
              fontFamily="JetBrains Mono, monospace"
              fontSize="10.2"
            >
              {node.sub}
            </text>
          </g>
        ))}

        {/* Small directional labels */}
        <text x="192" y="68" textAnchor="middle" fill="#0F6B66" fontFamily="JetBrains Mono, monospace" fontSize="9">
          ingest
        </text>
        <text x="398" y="68" textAnchor="middle" fill="#0F6B66" fontFamily="JetBrains Mono, monospace" fontSize="9">
          store
        </text>
        <text x="398" y="138" textAnchor="middle" fill="#0F6B66" fontFamily="JetBrains Mono, monospace" fontSize="9">
          semantic search
        </text>
      </svg>
    </div>
  );
}
