import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';

interface CustomSelectProps {
  id: string;
  name: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  invalid?: boolean;
  describedBy?: string;
  labelId?: string;
}

export default function CustomSelect({
  id,
  name,
  options,
  value,
  onChange,
  placeholder = 'Select an option',
  disabled = false,
  required = false,
  invalid = false,
  describedBy,
  labelId,
}: CustomSelectProps) {
  const reactId = useId();
  const listboxId = `${id || reactId}-listbox`;

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const optionRefs = useRef<(HTMLLIElement | null)[]>([]);
  const searchBufferRef = useRef('');
  const searchTimerRef = useRef<number | null>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const selectedIndex = options.indexOf(value);

  const updatePlacement = () => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const estimatedMenuHeight = Math.min(280, options.length * 42 + 16);
    setOpenUpward(spaceBelow < estimatedMenuHeight && spaceAbove > spaceBelow);
  };

  const openMenu = (initialIndex?: number) => {
    if (disabled) return;
    updatePlacement();
    setIsOpen(true);
    if (typeof initialIndex === 'number' && initialIndex >= 0) {
      setActiveIndex(initialIndex);
    } else if (selectedIndex >= 0) {
      setActiveIndex(selectedIndex);
    } else {
      setActiveIndex(0);
    }
  };

  const closeMenu = (returnFocus = false) => {
    setIsOpen(false);
    setActiveIndex(-1);
    if (returnFocus) {
      triggerRef.current?.focus();
    }
  };

  const selectOption = (index: number) => {
    const next = options[index];
    if (next === undefined) return;
    onChange(next);
    closeMenu(true);
  };

  const handleTypeAhead = (char: string) => {
    if (searchTimerRef.current !== null) {
      window.clearTimeout(searchTimerRef.current);
    }
    searchBufferRef.current += char.toLowerCase();
    searchTimerRef.current = window.setTimeout(() => {
      searchBufferRef.current = '';
      searchTimerRef.current = null;
    }, 500);

    const query = searchBufferRef.current;
    const matchIndex = options.findIndex((opt) => opt.toLowerCase().startsWith(query));
    if (matchIndex >= 0) {
      if (!isOpen) {
        openMenu(matchIndex);
      } else {
        setActiveIndex(matchIndex);
      }
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!isOpen) {
          openMenu(selectedIndex >= 0 ? selectedIndex : 0);
        } else {
          setActiveIndex((prev) => (prev + 1) % options.length);
        }
        return;

      case 'ArrowUp':
        event.preventDefault();
        if (!isOpen) {
          openMenu(selectedIndex >= 0 ? selectedIndex : options.length - 1);
        } else {
          setActiveIndex((prev) => (prev - 1 + options.length) % options.length);
        }
        return;

      case 'Home':
        event.preventDefault();
        if (!isOpen) {
          openMenu(0);
        } else {
          setActiveIndex(0);
        }
        return;

      case 'End':
        event.preventDefault();
        if (!isOpen) {
          openMenu(options.length - 1);
        } else {
          setActiveIndex(options.length - 1);
        }
        return;

      case 'Enter':
      case ' ':
        event.preventDefault();
        if (!isOpen) {
          openMenu();
        } else if (activeIndex >= 0) {
          selectOption(activeIndex);
        } else {
          closeMenu(true);
        }
        return;

      case 'Escape':
        if (isOpen) {
          event.preventDefault();
          closeMenu(true);
        }
        return;

      case 'Tab':
        if (isOpen) {
          closeMenu(false);
        }
        return;

      default:
        if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
          handleTypeAhead(event.key);
        }
    }
  };

  // Close on outside click & keep placement accurate on resize/scroll while open
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        closeMenu(false);
      }
    };

    const handleViewportChange = () => updatePlacement();

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('resize', handleViewportChange, { passive: true });
    window.addEventListener('scroll', handleViewportChange, { passive: true });

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleViewportChange);
      window.removeEventListener('scroll', handleViewportChange);
    };
  }, [isOpen, options.length]);

  // Keep keyboard-focused option scrolled into view
  useEffect(() => {
    if (isOpen && activeIndex >= 0) {
      optionRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest' });
    }
  }, [isOpen, activeIndex]);

  useEffect(() => {
    return () => {
      if (searchTimerRef.current !== null) {
        window.clearTimeout(searchTimerRef.current);
      }
    };
  }, []);

  const hasValue = Boolean(value);

  return (
    <div ref={containerRef} className="relative w-full">
      <input type="hidden" name={name} value={value} />

      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-labelledby={labelId}
        aria-required={required}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        aria-activedescendant={
          isOpen && activeIndex >= 0 ? `${listboxId}-opt-${activeIndex}` : undefined
        }
        disabled={disabled}
        onClick={() => (isOpen ? closeMenu(false) : openMenu())}
        onKeyDown={handleKeyDown}
        className={`flex h-[46px] w-full cursor-pointer items-center justify-between gap-2 rounded-[10px] border bg-surface-input px-3.5 py-2.5 text-left text-[0.94rem] transition-[border-color,box-shadow] duration-200 ease-out focus-visible:border-deep-green focus-visible:shadow-[0_0_0_3px_rgba(198,243,107,0.45)] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none ${
          isOpen
            ? 'border-deep-green shadow-[0_0_0_3px_rgba(198,243,107,0.45)]'
            : 'border-ink/24'
        }`}
      >
        <span
          className={`min-w-0 flex-1 truncate ${hasValue ? 'text-ink' : 'text-ink/52'}`}
        >
          {hasValue ? value : placeholder}
        </span>

        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={`shrink-0 text-deep-green transition-transform duration-200 ease-out motion-reduce:transition-none ${
            isOpen ? 'rotate-180' : ''
          }`}
        >
          <path
            d="M6 9l6 6 6-6"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isOpen ? (
        <ul
          ref={listRef}
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          className={`custom-select-menu absolute left-0 right-0 z-50 m-0 max-h-[272px] list-none overflow-y-auto rounded-[14px] border border-ink/16 bg-sand p-1.5 text-deep-green shadow-[0_18px_40px_-14px_rgba(15,42,46,0.3)] ${
            openUpward
              ? 'bottom-[calc(100%+6px)] origin-bottom'
              : 'top-[calc(100%+6px)] origin-top'
          }`}
        >
          {options.map((option, index) => {
            const isSelected = option === value;
            const isActive = index === activeIndex;

            return (
              <li
                key={option}
                ref={(el) => {
                  optionRefs.current[index] = el;
                }}
                id={`${listboxId}-opt-${index}`}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  selectOption(index);
                }}
                className={`flex cursor-pointer items-center justify-between gap-2 rounded-[9px] px-3 py-2.5 text-[0.92rem] leading-[1.35] transition-colors duration-150 ease-out motion-reduce:transition-none ${
                  isSelected
                    ? 'bg-deep-green font-semibold text-sand'
                    : isActive
                      ? 'bg-beige text-deep-green'
                      : 'text-deep-green'
                }`}
              >
                <span className="min-w-0 flex-1 break-words">{option}</span>
                {isSelected ? (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0 text-lime"
                  >
                    <path
                      d="M5 12.5l4.5 4.5L19 7.5"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
