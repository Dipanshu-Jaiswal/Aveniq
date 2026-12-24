interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  lead?: string;
  id?: string;
  dark?: boolean;
}

export default function SectionHeader({
  eyebrow,
  title,
  lead,
  id,
  dark = false,
}: SectionHeaderProps) {
  return (
    <div className="section-header">
      <span className={`eyebrow ${dark ? 'eyebrow--dark' : ''}`}>{eyebrow}</span>
      <h2 id={id}>{title}</h2>
      {lead ? <p className="section-lead">{lead}</p> : null}
    </div>
  );
}
