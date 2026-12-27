import { useState } from 'react';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import type { ThemePreference, UnitSystem } from '../types';
import {
  calculateProgress,
  dueDateFromCurrentWeek,
  dueDateFromLMP,
  formatISODate,
  formatReadableDate,
} from '../utils/pregnancy';

interface Props {
  initialUnits: UnitSystem;
  resolvedTheme: 'dark' | 'light';
  onCycleTheme: (next: ThemePreference) => void;
  onComplete: (dueDate: string, nickname: string, units: UnitSystem) => void;
}

type SetupMode = 'due_date' | 'current_week' | 'lmp';

export function OnboardingView({
  initialUnits,
  resolvedTheme,
  onCycleTheme,
  onComplete,
}: Props) {
  const defaultDue = dueDateFromCurrentWeek(16, 0);
  const [mode, setMode] = useState<SetupMode>('due_date');
  const [dueDateInput, setDueDateInput] = useState(defaultDue);
  const [weekInput, setWeekInput] = useState(16);
  const [daysInput, setDaysInput] = useState(0);
  const [lmpInput, setLmpInput] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 16 * 7);
    return formatISODate(d);
  });
  const [nickname, setNickname] = useState('Player Two');
  const [units, setUnits] = useState<UnitSystem>(initialUnits);

  const computedDueDate =
    mode === 'due_date'
      ? dueDateInput
      : mode === 'current_week'
        ? dueDateFromCurrentWeek(weekInput, daysInput)
        : lmpInput
          ? dueDateFromLMP(lmpInput)
          : '';

  const isValid = /^\d{4}-\d{2}-\d{2}$/.test(computedDueDate);
  const preview = isValid ? calculateProgress(computedDueDate) : null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    onComplete(computedDueDate, nickname.trim() || 'Player Two', units);
  }

  return (
    <main className="onboarding-wrap">
      <section className="onboarding-card" aria-labelledby="onboarding-title">
        <div className="onboarding-header">
          <div className="brand">
            <div className="brand-mark">P2</div>
            <div className="brand-text">
              <div className="brand-title">Player Two</div>
              <div className="brand-sub">DAD&apos;S FIELD GUIDE · W4–W40</div>
            </div>
          </div>

          <button
            type="button"
            id="onboarding-theme-toggle"
            className="icon-btn"
            aria-label="Toggle color theme"
            onClick={() => onCycleTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
          >
            {resolvedTheme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>

        <h1 id="onboarding-title" className="onboarding-title">
          Set your due date to boot the field guide.
        </h1>
        <p className="onboarding-desc">
          Track baby&apos;s size with real tech &amp; gaming hardware, read plain-English weekly build
          logs, and prep appointment questions. Everything stays offline on your device.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="segmented" role="tablist" aria-label="Date input method">
            <button
              type="button"
              id="mode-due-date"
              className={`segmented-btn ${mode === 'due_date' ? 'active' : ''}`}
              onClick={() => setMode('due_date')}
            >
              Due Date
            </button>
            <button
              type="button"
              id="mode-current-week"
              className={`segmented-btn ${mode === 'current_week' ? 'active' : ''}`}
              onClick={() => setMode('current_week')}
            >
              Current Week
            </button>
            <button
              type="button"
              id="mode-lmp"
              className={`segmented-btn ${mode === 'lmp' ? 'active' : ''}`}
              onClick={() => setMode('lmp')}
            >
              Last Period
            </button>
          </div>

          {mode === 'due_date' && (
            <div className="field-group">
              <label htmlFor="setup-due-date" className="field-label">
                Estimated Due Date
              </label>
              <input
                id="setup-due-date"
                type="date"
                className="text-input"
                value={dueDateInput}
                onChange={(e) => setDueDateInput(e.target.value)}
                required
              />
            </div>
          )}

          {mode === 'current_week' && (
            <div className="field-group">
              <div className="input-row-2">
                <div>
                  <label htmlFor="setup-week-num" className="field-label">
                    Current Week (4–40)
                  </label>
                  <input
                    id="setup-week-num"
                    type="number"
                    min={4}
                    max={40}
                    className="text-input"
                    value={weekInput}
                    onChange={(e) =>
                      setWeekInput(Math.max(4, Math.min(40, Number(e.target.value) || 4)))
                    }
                  />
                </div>
                <div>
                  <label htmlFor="setup-day-num" className="field-label">
                    Extra Days (0–6)
                  </label>
                  <input
                    id="setup-day-num"
                    type="number"
                    min={0}
                    max={6}
                    className="text-input"
                    value={daysInput}
                    onChange={(e) =>
                      setDaysInput(Math.max(0, Math.min(6, Number(e.target.value) || 0)))
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {mode === 'lmp' && (
            <div className="field-group">
              <label htmlFor="setup-lmp-date" className="field-label">
                First Day of Last Period
              </label>
              <input
                id="setup-lmp-date"
                type="date"
                className="text-input"
                value={lmpInput}
                onChange={(e) => setLmpInput(e.target.value)}
                required
              />
            </div>
          )}

          <div className="input-row-2" style={{ marginTop: 16 }}>
            <div className="field-group" style={{ marginTop: 0 }}>
              <label htmlFor="setup-nickname" className="field-label">
                Codename (Optional)
              </label>
              <input
                id="setup-nickname"
                type="text"
                maxLength={28}
                placeholder="Player Two"
                className="text-input"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
              />
            </div>

            <div className="field-group" style={{ marginTop: 0 }}>
              <span className="field-label">Units</span>
              <div className="segmented" style={{ height: 42 }}>
                <button
                  type="button"
                  id="setup-units-metric"
                  className={`segmented-btn ${units === 'metric' ? 'active' : ''}`}
                  onClick={() => setUnits('metric')}
                >
                  Metric
                </button>
                <button
                  type="button"
                  id="setup-units-imperial"
                  className={`segmented-btn ${units === 'imperial' ? 'active' : ''}`}
                  onClick={() => setUnits('imperial')}
                >
                  Imperial
                </button>
              </div>
            </div>
          </div>

          {preview && (
            <div className="preview-strip">
              <div>
                <div className="preview-label">Estimated Due Date</div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>
                  {formatReadableDate(computedDueDate)}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="preview-label">Starting At</div>
                <div className="preview-value">
                  Week {preview.clampedWeek} + {preview.daysRemainder}d
                </div>
              </div>
            </div>
          )}

          <button id="onboarding-submit" type="submit" className="primary-btn" disabled={!isValid}>
            Open Field Guide
            <ArrowRight size={17} />
          </button>
        </form>
      </section>
    </main>
  );
}
