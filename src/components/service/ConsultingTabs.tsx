import { useState, type KeyboardEvent } from 'react';
import type { StageTab } from '../../constants/consulting';

interface ConsultingTabsProps {
  stages: StageTab[];
}

export default function ConsultingTabs({ stages }: ConsultingTabsProps) {
  const [activeId, setActiveId] = useState(stages[0]?.id ?? '');
  const activeIndex = Math.max(0, stages.findIndex((s) => s.id === activeId));
  const active = stages[activeIndex];

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % stages.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + stages.length) % stages.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = stages.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      const target = stages[nextIndex];
      setActiveId(target.id);
      document.getElementById(`stage-tab-${target.id}`)?.focus();
    }
  };

  if (!active) return null;

  return (
    <div className="grid gap-6">
      <div
        role="tablist"
        aria-label="Current project stage"
        className="flex flex-wrap gap-2 rounded-full border border-ink/14 bg-sand p-1.5 w-fit"
      >
        {stages.map((stage, index) => {
          const isSelected = stage.id === active.id;
          return (
            <button
              key={stage.id}
              id={`stage-tab-${stage.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`stage-panel-${stage.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveId(stage.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`min-h-[44px] cursor-pointer rounded-full px-5 text-[0.9rem] font-semibold transition-colors duration-250 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal motion-reduce:transition-none ${
                isSelected
                  ? 'bg-deep-green text-sand'
                  : 'bg-transparent text-deep-green hover:bg-beige'
              }`}
            >
              {stage.label}
            </button>
          );
        })}
      </div>

      <div
        key={active.id}
        id={`stage-panel-${active.id}`}
        role="tabpanel"
        aria-labelledby={`stage-tab-${active.id}`}
        className="custom-select-menu grid gap-6 rounded-[28px] border border-ink/14 bg-sand p-[clamp(24px,4vw,44px)] shadow-soft min-[861px]:grid-cols-2"
      >
        <div className="grid content-start gap-4 min-[861px]:col-span-2">
          <span className="font-mono text-[0.76rem] font-medium uppercase tracking-[0.1em] text-teal">
            Stage · {active.label}
          </span>
          <h3 className="text-[clamp(1.4rem,2.4vw,2rem)] font-bold tracking-[-0.02em] text-ink">
            {active.headline}
          </h3>
        </div>

        <div className="grid content-start gap-3 rounded-[20px] border border-ink/10 bg-beige/60 p-6">
          <h4 className="font-mono text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-deep-green">
            Common challenges
          </h4>
          <ul className="m-0 grid list-none gap-2.5 p-0">
            {active.challenges.map((item) => (
              <li
                key={item}
                className="relative pl-5 text-[0.94rem] leading-[1.55] text-ink/80 before:absolute before:left-0 before:top-[0.55em] before:h-2 before:w-2 before:rounded-full before:bg-deep-green/40 before:content-['']"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid content-start gap-3 rounded-[20px] border border-teal/25 bg-deep-green p-6 text-sand">
          <h4 className="font-mono text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-beige">
            How we help
          </h4>
          <ul className="m-0 grid list-none gap-2.5 p-0">
            {active.howWeHelp.map((item) => (
              <li
                key={item}
                className="relative pl-5 text-[0.94rem] leading-[1.55] text-sand/88 before:absolute before:left-0 before:top-[0.55em] before:h-2 before:w-2 before:rounded-full before:bg-beige before:content-['']"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
