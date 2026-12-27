import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
} from 'lucide-react';
import type { AppointmentLog, AppointmentTemplate, CustomAppointment } from '../types';
import { APPOINTMENT_TEMPLATES } from '../data/appointments';
import { estimateDateForWeek, formatReadableDate } from '../utils/pregnancy';
import { getAppointmentLog } from '../utils/storage';

interface Props {
  dueDate: string;
  currentWeek: number;
  appointmentLogs: Record<string, AppointmentLog>;
  customAppointments: CustomAppointment[];
  expandedId: string | null;
  onChangeExpanded: (id: string | null) => void;
  onUpdateLog: (id: string, updater: (prev: AppointmentLog) => AppointmentLog) => void;
  onAddCustomAppointment: (title: string, weekNumber: number, visitDate: string) => string;
  onDeleteCustomAppointment: (id: string) => void;
}

interface UnifiedVisit {
  id: string;
  isCustom: boolean;
  weekStart: number;
  weekEnd: number;
  windowLabel: string;
  title: string;
  subtitle: string;
  template?: AppointmentTemplate;
}

export function AppointmentsView({
  dueDate,
  currentWeek,
  appointmentLogs,
  customAppointments,
  expandedId,
  onChangeExpanded,
  onUpdateLog,
  onAddCustomAppointment,
  onDeleteCustomAppointment,
}: Props) {
  const [newQuestionDrafts, setNewQuestionDrafts] = useState<Record<string, string>>({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customWeek, setCustomWeek] = useState(currentWeek);
  const [customDate, setCustomDate] = useState('');

  const visits: UnifiedVisit[] = [
    ...APPOINTMENT_TEMPLATES.map((t) => ({
      id: t.id,
      isCustom: false,
      weekStart: t.weekStart,
      weekEnd: t.weekEnd,
      windowLabel: t.windowLabel,
      title: t.title,
      subtitle: t.subtitle,
      template: t,
    })),
    ...customAppointments.map((c) => ({
      id: c.id,
      isCustom: true,
      weekStart: c.weekNumber,
      weekEnd: c.weekNumber,
      windowLabel: `Week ${c.weekNumber}`,
      title: c.title,
      subtitle: 'Custom logged appointment or follow-up scan',
    })),
  ].sort((a, b) => a.weekStart - b.weekStart);

  const completedCount = visits.filter(
    (v) => getAppointmentLog(appointmentLogs, v.id).completed
  ).length;

  const totalQuestionsChecked = visits.reduce((acc, v) => {
    const log = getAppointmentLog(appointmentLogs, v.id);
    return (
      acc +
      log.checkedDefaultIds.length +
      log.customQuestions.filter((q) => q.asked).length
    );
  }, 0);

  function handleAddCustomVisit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = customTitle.trim();
    if (!trimmed) return;
    const createdId = onAddCustomAppointment(trimmed, customWeek, customDate);
    setCustomTitle('');
    setCustomDate('');
    setShowAddForm(false);
    onChangeExpanded(createdId);
  }

  function handleAddQuestion(visitId: string, e: React.FormEvent) {
    e.preventDefault();
    const text = (newQuestionDrafts[visitId] || '').trim();
    if (!text) return;
    onUpdateLog(visitId, (prev) => ({
      ...prev,
      customQuestions: [
        ...prev.customQuestions,
        { id: `cq-${Date.now()}`, text, asked: false },
      ],
    }));
    setNewQuestionDrafts((prev) => ({ ...prev, [visitId]: '' }));
  }

  return (
    <div>
      <header className="apt-header">
        <div>
          <h1 className="apt-heading">Prenatal Appointments</h1>
          <p className="apt-subtitle">
            Standard clinic roadmap, dad prep questions, and local visit notes.
          </p>
        </div>

        <div className="apt-summary-pills">
          <span className="stat-pill">
            {completedCount}/{visits.length} visits
          </span>
          <span className="stat-pill">{totalQuestionsChecked} Qs asked</span>
          <button
            type="button"
            id="toggle-add-visit-btn"
            className="secondary-btn"
            onClick={() => setShowAddForm((v) => !v)}
          >
            <Plus size={15} />
            Add Visit
          </button>
        </div>
      </header>

      {showAddForm && (
        <form className="add-visit-form" onSubmit={handleAddCustomVisit}>
          <div className="section-eyebrow" style={{ marginBottom: 4 }}>
            Log Extra Appointment / Ultrasound
          </div>
          <div className="add-visit-grid">
            <div className="apt-inline-field">
              <label htmlFor="custom-visit-title" className="field-label">
                Visit Title
              </label>
              <input
                id="custom-visit-title"
                type="text"
                placeholder="e.g., Extra Growth Ultrasound"
                className="text-input"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                required
              />
            </div>

            <div className="apt-inline-field">
              <label htmlFor="custom-visit-week" className="field-label">
                Week
              </label>
              <input
                id="custom-visit-week"
                type="number"
                min={4}
                max={42}
                className="text-input"
                value={customWeek}
                onChange={(e) =>
                  setCustomWeek(Math.max(4, Math.min(42, Number(e.target.value) || currentWeek)))
                }
              />
            </div>

            <div className="apt-inline-field">
              <label htmlFor="custom-visit-date" className="field-label">
                Date (Optional)
              </label>
              <input
                id="custom-visit-date"
                type="date"
                className="text-input"
                value={customDate}
                onChange={(e) => setCustomDate(e.target.value)}
              />
            </div>
          </div>

          <div className="add-visit-actions">
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setShowAddForm(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              id="save-custom-visit-btn"
              className="primary-btn"
              style={{ width: 'auto', marginTop: 0, padding: '9px 16px', fontSize: 13.5 }}
            >
              Save Visit
            </button>
          </div>
        </form>
      )}

      <div className="apt-list">
        {visits.map((visit) => {
          const log = getAppointmentLog(appointmentLogs, visit.id);
          const isExpanded = expandedId === visit.id;
          const isCurrentWindow =
            currentWeek >= visit.weekStart && currentWeek <= visit.weekEnd && !log.completed;

          const defaultQs = visit.template?.defaultQuestions ?? [];
          const totalQs = defaultQs.length + log.customQuestions.length;
          const askedCount =
            log.checkedDefaultIds.filter((id) => defaultQs.some((q) => q.id === id)).length +
            log.customQuestions.filter((q) => q.asked).length;

          const estDate = estimateDateForWeek(dueDate, visit.weekStart);

          return (
            <article
              key={visit.id}
              id={`card-${visit.id}`}
              className={`apt-card ${isCurrentWindow ? 'is-active-window' : ''}`}
            >
              <button
                type="button"
                id={`toggle-${visit.id}`}
                className="apt-card-header"
                aria-expanded={isExpanded}
                onClick={() => onChangeExpanded(isExpanded ? null : visit.id)}
              >
                <div className="apt-header-left">
                  <div className="apt-badges">
                    <span className="window-pill">{visit.windowLabel}</span>
                    {log.completed && <span className="status-tag done">Logged</span>}
                    {isCurrentWindow && <span className="status-tag now">This Window</span>}
                    {visit.isCustom && <span className="status-tag custom">Custom</span>}
                  </div>
                  <h2 className="apt-card-title">{visit.title}</h2>
                  <div className="apt-card-meta">
                    <span>
                      {log.visitDate
                        ? `Date: ${formatReadableDate(log.visitDate)}`
                        : `Est. ~${estDate}`}
                    </span>
                    {totalQs > 0 && (
                      <span>
                        · {askedCount}/{totalQs} Qs
                      </span>
                    )}
                    {log.heartRateBpm && <span>· HR {log.heartRateBpm} bpm</span>}
                    {log.notes.trim() && <span>· Has notes</span>}
                  </div>
                </div>

                <div className="apt-header-right">
                  {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
              </button>

              {isExpanded && (
                <div className="apt-body">
                  {/* Visit Date, Heart Rate & Completion Controls */}
                  <div className="apt-controls-bar">
                    <div className="apt-inline-field">
                      <label htmlFor={`date-${visit.id}`} className="field-label">
                        Scheduled / Visit Date
                      </label>
                      <input
                        id={`date-${visit.id}`}
                        type="date"
                        className="apt-inline-input"
                        value={log.visitDate}
                        onChange={(e) =>
                          onUpdateLog(visit.id, (prev) => ({
                            ...prev,
                            visitDate: e.target.value,
                          }))
                        }
                      />
                    </div>

                    <div className="apt-inline-field">
                      <label htmlFor={`hr-${visit.id}`} className="field-label">
                        Baby HR (BPM)
                      </label>
                      <input
                        id={`hr-${visit.id}`}
                        type="text"
                        inputMode="numeric"
                        placeholder="e.g. 152"
                        maxLength={10}
                        className="apt-inline-input"
                        value={log.heartRateBpm}
                        onChange={(e) =>
                          onUpdateLog(visit.id, (prev) => ({
                            ...prev,
                            heartRateBpm: e.target.value,
                          }))
                        }
                      />
                    </div>

                    <button
                      type="button"
                      id={`complete-${visit.id}`}
                      className={`complete-toggle ${log.completed ? 'completed' : ''}`}
                      onClick={() =>
                        onUpdateLog(visit.id, (prev) => ({
                          ...prev,
                          completed: !prev.completed,
                        }))
                      }
                    >
                      <CheckCircle2 size={15} />
                      {log.completed ? 'Visit Logged' : 'Mark Done'}
                    </button>
                  </div>

                  {/* What to Expect */}
                  {visit.template && (
                    <div>
                      <div className="section-eyebrow" style={{ marginBottom: 8 }}>
                        What to Expect
                      </div>
                      <ul className="expect-list">
                        {visit.template.whatToExpect.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Questions Checklist + Custom Questions */}
                  <div>
                    <div className="questions-header">
                      <div className="section-eyebrow" style={{ margin: 0 }}>
                        Questions to Ask
                      </div>
                      <span className="questions-count">
                        {askedCount} / {totalQs} asked
                      </span>
                    </div>

                    <ul className="question-list">
                      {defaultQs.map((q) => {
                        const checked = log.checkedDefaultIds.includes(q.id);
                        return (
                          <li key={q.id} className={`question-item ${checked ? 'asked' : ''}`}>
                            <button
                              type="button"
                              id={`q-${q.id}`}
                              className="question-check-btn"
                              aria-pressed={checked}
                              onClick={() =>
                                onUpdateLog(visit.id, (prev) => {
                                  const exists = prev.checkedDefaultIds.includes(q.id);
                                  return {
                                    ...prev,
                                    checkedDefaultIds: exists
                                      ? prev.checkedDefaultIds.filter((x) => x !== q.id)
                                      : [...prev.checkedDefaultIds, q.id],
                                  };
                                })
                              }
                            >
                              <span className="checkbox-box" aria-hidden="true">
                                {checked && <Check size={13} strokeWidth={3} />}
                              </span>
                              <span className="question-text">{q.text}</span>
                            </button>
                          </li>
                        );
                      })}

                      {log.customQuestions.map((cq) => (
                        <li key={cq.id} className={`question-item ${cq.asked ? 'asked' : ''}`}>
                          <button
                            type="button"
                            id={`q-${cq.id}`}
                            className="question-check-btn"
                            aria-pressed={cq.asked}
                            onClick={() =>
                              onUpdateLog(visit.id, (prev) => ({
                                ...prev,
                                customQuestions: prev.customQuestions.map((item) =>
                                  item.id === cq.id ? { ...item, asked: !item.asked } : item
                                ),
                              }))
                            }
                          >
                            <span className="checkbox-box" aria-hidden="true">
                              {cq.asked && <Check size={13} strokeWidth={3} />}
                            </span>
                            <span className="question-text">{cq.text}</span>
                          </button>

                          <button
                            type="button"
                            className="delete-q-btn"
                            aria-label="Delete custom question"
                            onClick={() =>
                              onUpdateLog(visit.id, (prev) => ({
                                ...prev,
                                customQuestions: prev.customQuestions.filter(
                                  (item) => item.id !== cq.id
                                ),
                              }))
                            }
                          >
                            <Trash2 size={14} />
                          </button>
                        </li>
                      ))}
                    </ul>

                    <form
                      className="custom-q-form"
                      onSubmit={(e) => handleAddQuestion(visit.id, e)}
                    >
                      <input
                        id={`add-q-input-${visit.id}`}
                        type="text"
                        placeholder="Add your own question for this visit..."
                        className="custom-q-input"
                        value={newQuestionDrafts[visit.id] || ''}
                        onChange={(e) =>
                          setNewQuestionDrafts((prev) => ({
                            ...prev,
                            [visit.id]: e.target.value,
                          }))
                        }
                      />
                      <button
                        type="submit"
                        id={`add-q-btn-${visit.id}`}
                        className="custom-q-submit"
                        disabled={!(newQuestionDrafts[visit.id] || '').trim()}
                      >
                        <Plus size={15} />
                        Add
                      </button>
                    </form>
                  </div>

                  {/* Local Visit Notes */}
                  <div>
                    <div className="notes-header">
                      <label
                        htmlFor={`notes-${visit.id}`}
                        className="section-eyebrow"
                        style={{ margin: 0 }}
                      >
                        Visit Notes
                      </label>
                      {log.updatedAt && (
                        <span className="saved-badge">Saved locally</span>
                      )}
                    </div>
                    <textarea
                      id={`notes-${visit.id}`}
                      className="notes-textarea"
                      placeholder="Jot down doctor feedback, measurements, test follow-ups, or reminders..."
                      value={log.notes}
                      onChange={(e) =>
                        onUpdateLog(visit.id, (prev) => ({
                          ...prev,
                          notes: e.target.value,
                        }))
                      }
                    />
                  </div>

                  {visit.isCustom && (
                    <div className="apt-footer-row">
                      <button
                        type="button"
                        className="danger-btn"
                        onClick={() => onDeleteCustomAppointment(visit.id)}
                      >
                        <Trash2 size={14} />
                        Delete Custom Visit
                      </button>
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
