import { forwardRef } from 'react';

interface TimelinePointerProps {
  activeStep: string;
  rocketTiltDeg?: number;
}

const SCENE_IDS = ['01', '02', '03', '04', '05', '06'] as const;

function SceneSvg({ step, rocketTiltDeg }: { step: string; rocketTiltDeg: number }) {
  switch (step) {
    case '01':
      // Step 1 to 2 — Idea: head silhouette thinking, thought bubbles, glowing light bulb
      return (
        <svg viewBox="0 0 64 64" className="scene-svg" fill="none" aria-hidden="true">
          {/* Head silhouette */}
          <path
            d="M21 50v-6.5c-4.5-2.6-7.2-7.4-7.2-12.8 0-8.2 6.6-14.5 14.8-14.5 6.8 0 12.6 4.4 14.2 10.6l2.4 4.8c.5 1-.2 2.2-1.3 2.2h-2.1v4.2c0 2.6-2.1 4.8-4.7 4.8H33V50H21Z"
            fill="#E8DCC4"
            fillOpacity="0.92"
          />
          <circle cx="34.5" cy="30" r="1.5" fill="#173D32" />
          {/* Thought bubbles rising */}
          <circle cx="43" cy="21" r="2.2" fill="#E8DCC4" className="scene-bubble-1" />
          <circle cx="47.5" cy="15.5" r="3" fill="#E8DCC4" className="scene-bubble-2" />
          {/* Glowing light bulb */}
          <g className="scene-idea-bulb">
            <circle cx="49" cy="14" r="9.5" fill="#E8DCC4" className="scene-bulb-halo" />
            <path
              d="M49 7a5.2 5.2 0 0 0-3.2 9.2c.5.4.8 1 .9 1.6h4.6c.1-.6.4-1.2.9-1.6A5.2 5.2 0 0 0 49 7Z"
              fill="#E8DCC4"
              stroke="#173D32"
              strokeWidth="1.2"
            />
            <path d="M47 20h4" stroke="#E8DCC4" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        </svg>
      );

    case '02':
      // Step 2 to 3 — Plan: clipboard where checklist lines get written and ticked one by one
      return (
        <svg viewBox="0 0 64 64" className="scene-svg" fill="none" aria-hidden="true">
          <rect
            x="14"
            y="12"
            width="36"
            height="42"
            rx="5"
            fill="#173D32"
            stroke="#E8DCC4"
            strokeWidth="2.4"
          />
          <rect
            x="24"
            y="7.5"
            width="16"
            height="8"
            rx="3"
            fill="#E8DCC4"
          />
          {/* Row 1 */}
          <path d="M20.5 25.5l2.2 2.2 3.8-4" stroke="#E8DCC4" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" className="scene-tick-1" />
          <line x1="30" y1="25.5" x2="44" y2="25.5" stroke="#E8DCC4" strokeWidth="2.4" strokeLinecap="round" className="scene-line-1" />
          {/* Row 2 */}
          <path d="M20.5 35.5l2.2 2.2 3.8-4" stroke="#E8DCC4" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" className="scene-tick-2" />
          <line x1="30" y1="35.5" x2="44" y2="35.5" stroke="#E8DCC4" strokeWidth="2.4" strokeLinecap="round" className="scene-line-2" />
          {/* Row 3 */}
          <path d="M20.5 45.5l2.2 2.2 3.8-4" stroke="#E8DCC4" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" className="scene-tick-3" />
          <line x1="30" y1="45.5" x2="41" y2="45.5" stroke="#E8DCC4" strokeWidth="2.4" strokeLinecap="round" className="scene-line-3" />
        </svg>
      );

    case '03':
      // Step 3 to 4 — Design: pencil drawing a screen wireframe
      return (
        <svg viewBox="0 0 64 64" className="scene-svg" fill="none" aria-hidden="true">
          {/* Screen wireframe drawn progressively */}
          <rect
            x="10"
            y="16"
            width="42"
            height="32"
            rx="4"
            stroke="#E8DCC4"
            strokeWidth="2.2"
            className="scene-wire-frame"
          />
          <line x1="10" y1="24" x2="52" y2="24" stroke="#E8DCC4" strokeWidth="2" className="scene-wire-bar" />
          <rect x="15" y="29" width="14" height="14" rx="2" stroke="#E8DCC4" strokeWidth="2" className="scene-wire-box" />
          <line x1="33" y1="31" x2="47" y2="31" stroke="#E8DCC4" strokeWidth="2" strokeLinecap="round" className="scene-wire-line-1" />
          <line x1="33" y1="37" x2="45" y2="37" stroke="#E8DCC4" strokeWidth="2" strokeLinecap="round" className="scene-wire-line-2" />
          <line x1="33" y1="42" x2="42" y2="42" stroke="#E8DCC4" strokeWidth="2" strokeLinecap="round" className="scene-wire-line-3" />
          {/* Moving pencil */}
          <g className="scene-pencil">
            <path d="M39 11l6 6-14 14-7 1 1-7L39 11Z" fill="#E8DCC4" stroke="#0F2A2E" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M36 14l6 6" stroke="#173D32" strokeWidth="1.5" />
          </g>
        </svg>
      );

    case '04':
      // Step 4 to 5 — Develop: laptop with code lines typing
      return (
        <svg viewBox="0 0 64 64" className="scene-svg" fill="none" aria-hidden="true">
          {/* Laptop screen */}
          <rect x="12" y="14" width="40" height="27" rx="3.5" fill="#0F2A2E" stroke="#E8DCC4" strokeWidth="2.3" />
          {/* Laptop base */}
          <path d="M7 43h50l-3.5 5.5H10.5L7 43Z" fill="#E8DCC4" />
          {/* Typing code lines */}
          <line x1="17" y1="21" x2="36" y2="21" stroke="#E8DCC4" strokeWidth="2.2" strokeLinecap="round" className="scene-code-1" />
          <line x1="21" y1="27" x2="45" y2="27" stroke="#E8DCC4" strokeWidth="2.2" strokeLinecap="round" className="scene-code-2" />
          <line x1="21" y1="33" x2="38" y2="33" stroke="#E8DCC4" strokeWidth="2.2" strokeLinecap="round" className="scene-code-3" />
          <line x1="41" y1="33" x2="45" y2="33" stroke="#E8DCC4" strokeWidth="2.2" strokeLinecap="round" className="scene-cursor" />
        </svg>
      );

    case '05':
      // Step 5 to 6 — Launch: rocket flying along the path with flame and smoke
      return (
        <svg
          viewBox="0 0 64 64"
          className="scene-svg"
          fill="none"
          aria-hidden="true"
          style={{ transform: `rotate(${rocketTiltDeg.toFixed(1)}deg)` }}
        >
          {/* Smoke puffs */}
          <circle cx="27" cy="49" r="3.5" fill="#E8DCC4" fillOpacity="0.65" className="scene-smoke-1" />
          <circle cx="37" cy="50" r="4" fill="#E8DCC4" fillOpacity="0.55" className="scene-smoke-2" />
          <circle cx="32" cy="53" r="4.5" fill="#E8DCC4" fillOpacity="0.45" className="scene-smoke-3" />
          {/* Flame */}
          <g className="scene-flame">
            <path d="M27.5 39L32 51l4.5-12H27.5Z" fill="#E8DCC4" />
            <path d="M29.8 39L32 45.5l2.2-6.5h-4.4Z" fill="#F5EEDF" />
          </g>
          {/* Rocket body */}
          <path
            d="M32 10c6.5 6.5 8.5 14.5 8.5 23v6h-17v-6c0-8.5 2-16.5 8.5-23Z"
            fill="#E8DCC4"
            stroke="#0F2A2E"
            strokeWidth="1.6"
          />
          <circle cx="32" cy="25" r="4.2" fill="#173D32" stroke="#E8DCC4" strokeWidth="1.8" />
          {/* Fins */}
          <path d="M23.5 30.5L16.5 38h7M40.5 30.5L47.5 38h-7" fill="#E8DCC4" />
        </svg>
      );

    default:
      // At step 6 — Maintain: gears turning around a shield with a check mark
      return (
        <svg viewBox="0 0 64 64" className="scene-svg" fill="none" aria-hidden="true">
          {/* Small gear top-left */}
          <g className="scene-gear-ccw">
            <circle cx="17" cy="20" r="5" stroke="#E8DCC4" strokeWidth="2" />
            <path
              d="M17 12.5v2.2M17 25.3v2.2M9.5 20h2.2M22.3 20h2.2M11.7 14.7l1.6 1.6M20.7 23.7l1.6 1.6M22.3 14.7l-1.6 1.6M13.3 23.7l-1.6 1.6"
              stroke="#E8DCC4"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
          {/* Small gear bottom-right */}
          <g className="scene-gear-cw">
            <circle cx="48" cy="43" r="5.2" stroke="#E8DCC4" strokeWidth="2" />
            <path
              d="M48 35.3v2.2M48 48.5v2.2M40.3 43h2.2M53.5 43h2.2M42.6 37.6l1.5 1.5M51.9 46.9l1.5 1.5M53.4 37.6l-1.5 1.5M44.1 46.9l-1.5 1.5"
              stroke="#E8DCC4"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
          {/* Center shield with check mark */}
          <path
            d="M32 14l14 5.5v11.5c0 8.5-5.8 15.2-14 18.5-8.2-3.3-14-10-14-18.5V19.5L32 14Z"
            fill="#173D32"
            stroke="#E8DCC4"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M25.5 31.5l4.5 4.5 8.8-9.5"
            stroke="#E8DCC4"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

const TimelinePointer = forwardRef<HTMLDivElement, TimelinePointerProps>(
  function TimelinePointer({ activeStep, rocketTiltDeg = 0 }, ref) {
    return (
      <div
        ref={ref}
        className="timeline-orb"
        aria-hidden="true"
        style={{ opacity: 0, transform: 'translate3d(0px, 0px, 0px) translate(-50%, -50%)' }}
      >
        <span key={`ring-${activeStep}`} className="timeline-orb-ring" />
        <div className="timeline-scene-stack">
          {SCENE_IDS.map((stepId) => {
            const isActive = stepId === activeStep;
            return (
              <span
                key={stepId}
                className={`timeline-scene ${isActive ? 'is-active' : ''}`}
              >
                <SceneSvg step={stepId} rocketTiltDeg={rocketTiltDeg} />
              </span>
            );
          })}
        </div>
      </div>
    );
  }
);

export default TimelinePointer;
