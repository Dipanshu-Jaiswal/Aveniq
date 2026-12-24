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

export default function Logo({ size = 'md', variant = 'light', className = '' }: LogoProps) {
  const dimension = iconSizes[size];

  return (
    <span
      className={`logo logo--${size} logo--${variant} ${className}`.trim()}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 128 128"
        width={dimension}
        height={dimension}
        className="logo-icon"
        aria-hidden="true"
        focusable="false"
      >
        <rect width="128" height="128" rx="24" fill="#173D32" />
        <g fill="none" stroke="#E8DCC4" strokeWidth="12" strokeLinecap="round">
          <path d="M32 98 56 36M72 48 96 98M42 76 82 70" />
        </g>
        <circle cx="64" cy="24" r="9" fill="#C6F36B" />
      </svg>
      <span className="logo-text">{brand.name}</span>
    </span>
  );
}
