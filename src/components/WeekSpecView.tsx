import { ArrowUpRight, CalendarClock, Cpu, HeartHandshake } from 'lucide-react';
import type { AppointmentLog, UnitSystem } from '../types';
import { APPOINTMENT_TEMPLATES } from '../data/appointments';
import { getWeekSpec } from '../data/weeks';
import {
  estimateDateForWeek,
  findRelevantAppointment,
  formatLength,
  formatReadableDate,
  formatWeight,
  type PregnancyProgress,
} from '../utils/pregnancy';
import { getAppointmentLog } from '../utils/storage';
import { GadgetIllustration } from './GadgetIllustration';
import { WeekScrubber } from './WeekScrubber';

interface Props {
  dueDate: string;
  nickname: string;
  units: UnitSystem;
  progress: PregnancyProgress;
  selectedWeek: number;
  appointmentLogs: Record<string, AppointmentLog>;
  onSelectWeek: (week: number) => void;
  onOpenAppointment: (appointmentId: string) => void;
}

export function WeekSpecView({
  dueDate,
  nickname,
  units,
  progress,
  selectedWeek,
  appointmentLogs,
  onSelectWeek,
  onOpenAppointment,
}: Props) {
  const spec = getWeekSpec(selectedWeek);
  const isViewingToday = selectedWeek === progress.clampedWeek;

  const lengthFormatted = formatLength(spec.lengthCm, units);
  const weightFormatted = formatWeight(spec.weightG, units);
  const dimensionCaption = `${lengthFormatted} · ${spec.measurementBasis.toUpperCase()}`;

  const relevantApt = findRelevantAppointment(selectedWeek, APPOINTMENT_TEMPLATES);
  const relevantLog = relevantApt
    ? getAppointmentLog(appointmentLogs, relevantApt.template.id)
    : null;

  const totalQs = relevantApt
    ? relevantApt.template.defaultQuestions.length + (relevantLog?.customQuestions.length ?? 0)
    : 0;
  const askedQs = relevantApt
    ? (relevantLog?.checkedDefaultIds.length ?? 0) +
      (relevantLog?.customQuestions.filter((q) => q.asked).length ?? 0)
    : 0;

  const countdownLabel = progress.isPastDue
    ? `${Math.abs(progress.daysRemaining)}d past due`
    : progress.daysRemaining === 0
      ? 'Due date today'
      : `${progress.daysRemaining}d to go`;

  return (
    <div>
      {/* Status & Scrubber Banner */}
      <section className="status-banner" aria-label="Pregnancy status and week navigation">
        <div className="status-top">
          <h1 className="week-heading">
            <span>Week {spec.week}</span>
            {isViewingToday ? (
              <span className="week-day-badge">
                +{progress.daysRemainder}d · Today
              </span>
            ) : (
              <span className="week-day-badge">
                {selectedWeek < progress.clampedWeek ? 'Past Log' : 'Preview'} · ~
                {estimateDateForWeek(dueDate, spec.week)}
              </span>
            )}
          </h1>

          <div className="status-meta">
            <span className="meta-item">Trimester {spec.trimester}</span>
            <span className="meta-item">{countdownLabel}</span>
            <span className="meta-item">Due {formatReadableDate(dueDate)}</span>
          </div>
        </div>

        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={progress.percentComplete}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Overall pregnancy progress"
        >
          <div className="progress-fill" style={{ width: `${progress.percentComplete}%` }} />
        </div>

        <WeekScrubber
          selectedWeek={selectedWeek}
          currentWeek={progress.clampedWeek}
          onSelectWeek={onSelectWeek}
        />
      </section>

      {/* Main Two-Column Spec Sheet */}
      <div className="spec-grid">
        {/* Left: Hero Tech & Gaming Size Comparison */}
        <article className="panel hero-card" aria-labelledby="hero-object-heading">
          <div className="hero-top">
            <span className="category-tag">{spec.category}</span>
            <span className="est-date-tag">
              SPEC #{String(spec.week).padStart(2, '0')} / 40
            </span>
          </div>

          <div className="hero-title-block">
            <p className="hero-kicker">{nickname} is roughly the size of a</p>
            <h2 id="hero-object-heading" className="hero-object-name">
              {spec.objectName}
            </h2>
          </div>

          <GadgetIllustration iconId={spec.iconId} dimensionLabel={dimensionCaption} />

          <div className="hero-scale-copy">
            <p className="hero-scale-note">{spec.scaleNote}</p>
            {spec.weightNote && <p className="hero-weight-note">{spec.weightNote}</p>}
          </div>

          <div className="spec-metrics">
            <div className="spec-cell">
              <div className="spec-cell-label">Length</div>
              <div className="spec-cell-value">{lengthFormatted}</div>
              <div className="spec-cell-sub">{spec.measurementBasis}</div>
            </div>
            <div className="spec-cell">
              <div className="spec-cell-label">Est. Weight</div>
              <div className="spec-cell-value">{weightFormatted}</div>
              <div className="spec-cell-sub">Median</div>
            </div>
            <div className="spec-cell">
              <div className="spec-cell-label">Stage</div>
              <div className="spec-cell-value">T{spec.trimester}</div>
              <div className="spec-cell-sub">{progress.percentComplete}% elapsed</div>
            </div>
          </div>
        </article>

        {/* Right: Development Brief + Appointment Nudge */}
        <div className="brief-stack">
          <article className="panel" aria-label="Weekly development brief">
            <div className="section-block">
              <h3 className="section-eyebrow">
                <Cpu size={14} />
                Baby&apos;s Build Log
              </h3>
              <ul className="build-log-list">
                {spec.babyBuildLog.map((entry, idx) => (
                  <li key={idx} className="build-log-item">
                    <span className="build-log-idx">0{idx + 1}</span>
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="section-block">
              <h3 className="section-eyebrow">
                <HeartHandshake size={14} />
                What Mom&apos;s Going Through
              </h3>
              <p className="mom-prose">{spec.momUpdate}</p>

              <div className="dad-move-box">
                <div className="dad-move-label">Dad&apos;s Move This Week</div>
                <p className="dad-move-text">{spec.dadTip}</p>
              </div>
            </div>
          </article>

          {relevantApt && (
            <button
              type="button"
              id="upcoming-apt-nudge"
              className="nudge-card"
              onClick={() => onOpenAppointment(relevantApt.template.id)}
            >
              <div>
                <div className="nudge-eyebrow">
                  <CalendarClock size={12} style={{ verticalAlign: '-1px', marginRight: 5 }} />
                  {relevantApt.status === 'now'
                    ? `Current Appointment Window · ${relevantApt.template.windowLabel}`
                    : `Next Milestone Visit · ${relevantApt.template.windowLabel}`}
                </div>
                <div className="nudge-title">{relevantApt.template.title}</div>
                <div className="nudge-sub">
                  {askedQs} of {totalQs} prep questions checked · Tap to open visit sheet &amp; notes
                </div>
              </div>
              <ArrowUpRight size={20} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
