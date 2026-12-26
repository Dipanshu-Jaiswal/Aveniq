interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  lead?: string;
  id?: string;
  dark?: boolean;
  as?: 'h1' | 'h2';
}

export default function SectionHeader({
  eyebrow,
  title,
  lead,
  id,
  dark = false,
  as = 'h2',
}: SectionHeaderProps) {
  const Heading = as;
  const eyebrowClass = dark
    ? 'eyebrow-pill eyebrow-pill-dark text-beige bg-ink/45 border-beige/30'
    : 'eyebrow-pill text-deep-green bg-sand/85 border-ink/14';

  return (
    <div className="mb-[clamp(28px,4vw,44px)] grid max-w-[680px] gap-3">
      <span
        className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[0.78rem] font-medium uppercase tracking-[0.08em] ${eyebrowClass}`}
      >
        {eyebrow}
      </span>
      <Heading id={id}>{title}</Heading>
      {lead ? (
        <p className="max-w-[62ch] text-[clamp(1rem,1.4vw,1.1rem)] text-ink/72">{lead}</p>
      ) : null}
    </div>
  );
}
