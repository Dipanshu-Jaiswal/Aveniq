import { brand } from '../../constants/content';

export type LogoSize = 'sm' | 'md' | 'lg';
export type LogoVariant = 'light' | 'dark';

interface LogoProps {
  size?: LogoSize;
  variant?: LogoVariant;
  className?: string;
}

const iconSizes: Record<LogoSize, number> = {
  sm: 28,
  md: 32,
  lg: 40,
};

const sizeClasses: Record<LogoSize, string> = {
  sm: 'text-[1.05rem] gap-2',
  md: 'text-[1.25rem] gap-2.5',
  lg: 'text-[1.55rem] gap-3',
};

export default function Logo({ size = 'md', variant = 'light', className = '' }: LogoProps) {
  const dimension = iconSizes[size];
  const colorClass = variant === 'dark' ? 'text-sand' : 'text-ink';
  const iconRingClass =
    variant === 'dark' ? 'rounded-[20%] shadow-[inset_0_0_0_1px_rgba(232,220,196,0.2)]' : '';

  return (
    <span
      className={`inline-flex items-center font-sans font-bold leading-none tracking-[-0.025em] ${sizeClasses[size]} ${colorClass} ${className}`.trim()}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 128 128"
        width={dimension}
        height={dimension}
        className={`block shrink-0 ${iconRingClass}`.trim()}
        aria-hidden="true"
        focusable="false"
      >
        <rect width="128" height="128" rx="24" fill="#173D32" />
        <g fill="none" stroke="#E8DCC4" strokeWidth="12" strokeLinecap="round">
          <path d="M32 98 56 36M72 48 96 98M42 76 82 70" />
        </g>
        <circle cx="64" cy="24" r="9" fill="#C6F36B" />
      </svg>
      <span className="whitespace-nowrap">{brand.name}</span>
    </span>
  );
}
