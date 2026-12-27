import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MAX_WEEK, MIN_WEEK } from '../data/weeks';

interface Props {
  selectedWeek: number;
  currentWeek: number;
  onSelectWeek: (week: number) => void;
}

const ALL_WEEKS = Array.from({ length: MAX_WEEK - MIN_WEEK + 1 }, (_, i) => MIN_WEEK + i);

export function WeekScrubber({ selectedWeek, currentWeek, onSelectWeek }: Props) {
  const stripRef = useRef<HTMLDivElement | null>(null);
  const chipRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const strip = stripRef.current;
    const centerActive = (smooth: boolean) => {
      const activeChip = chipRefs.current[selectedWeek];
      if (!activeChip || !strip) return;
      const targetLeft =
        activeChip.offsetLeft - strip.clientWidth / 2 + activeChip.clientWidth / 2;
      strip.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: smooth ? 'smooth' : 'auto',
      });
    };

    centerActive(hasMountedRef.current);
    hasMountedRef.current = true;

    if (!strip || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => centerActive(false));
    ro.observe(strip);
    return () => ro.disconnect();
  }, [selectedWeek]);

  return (
    <div className="scrubber-shell" aria-label="Week selector">
      <button
        type="button"
        id="week-prev-btn"
        className="scrubber-arrow"
        aria-label="Previous week"
        disabled={selectedWeek <= MIN_WEEK}
        onClick={() => onSelectWeek(Math.max(MIN_WEEK, selectedWeek - 1))}
      >
        <ChevronLeft size={16} />
      </button>

      <div ref={stripRef} className="scrubber-strip">
        {ALL_WEEKS.map((w) => {
          const isSelected = w === selectedWeek;
          const isCurrent = w === currentWeek;
          return (
            <button
              key={w}
              ref={(el) => {
                chipRefs.current[w] = el;
              }}
              type="button"
              id={`week-chip-${w}`}
              className={`week-chip ${isSelected ? 'is-selected' : ''} ${
                isCurrent ? 'is-current' : ''
              }`}
              aria-pressed={isSelected}
              aria-label={`Week ${w}${isCurrent ? ' (current week)' : ''}`}
              onClick={() => onSelectWeek(w)}
            >
              W{w}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        id="week-next-btn"
        className="scrubber-arrow"
        aria-label="Next week"
        disabled={selectedWeek >= MAX_WEEK}
        onClick={() => onSelectWeek(Math.min(MAX_WEEK, selectedWeek + 1))}
      >
        <ChevronRight size={16} />
      </button>

      {selectedWeek !== currentWeek && (
        <button
          type="button"
          id="week-jump-today"
          className="today-jump-btn"
          onClick={() => onSelectWeek(currentWeek)}
        >
          Now (W{currentWeek})
        </button>
      )}
    </div>
  );
}
