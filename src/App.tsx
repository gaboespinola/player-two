import { useEffect, useMemo, useState } from 'react';
import { CalendarCheck2, Cpu, Moon, Settings, Sun } from 'lucide-react';
import type { AppointmentLog, AppSettings, AppState, ThemePreference, UnitSystem } from './types';
import { APPOINTMENT_TEMPLATES } from './data/appointments';
import { calculateProgress, findRelevantAppointment } from './utils/pregnancy';
import {
  createInitialState,
  getAppointmentLog,
  loadAppState,
  saveAppState,
} from './utils/storage';
import { OnboardingView } from './components/OnboardingView';
import { WeekSpecView } from './components/WeekSpecView';
import { AppointmentsView } from './components/AppointmentsView';
import { SettingsModal } from './components/SettingsModal';

type ActiveTab = 'week' | 'appointments';

function resolveTheme(pref: ThemePreference): 'dark' | 'light' {
  if (pref === 'dark' || pref === 'light') return pref;
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'dark';
}

export function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [resolvedTheme, setResolvedTheme] = useState<'dark' | 'light'>(() =>
    resolveTheme(loadAppState().settings.theme)
  );
  const [activeTab, setActiveTab] = useState<ActiveTab>('week');
  const [expandedAppointmentId, setExpandedAppointmentId] = useState<string | null>(() => {
    const initial = loadAppState();
    const wk = initial.settings.dueDate ? calculateProgress(initial.settings.dueDate).clampedWeek : 16;
    return findRelevantAppointment(wk, APPOINTMENT_TEMPLATES)?.template.id ?? APPOINTMENT_TEMPLATES[0].id;
  });
  const [settingsOpen, setSettingsOpen] = useState(false);

  const progress = useMemo(
    () => (state.settings.dueDate ? calculateProgress(state.settings.dueDate) : null),
    [state.settings.dueDate]
  );

  const [selectedWeek, setSelectedWeek] = useState<number>(() => {
    const initial = loadAppState();
    return initial.settings.dueDate ? calculateProgress(initial.settings.dueDate).clampedWeek : 16;
  });

  // Persist every state change locally
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  // Sync resolved theme with DOM and system preference changes
  useEffect(() => {
    const apply = () => {
      const next = resolveTheme(state.settings.theme);
      setResolvedTheme(next);
      document.documentElement.setAttribute('data-theme', next);
    };
    apply();

    if (state.settings.theme !== 'system' || !window.matchMedia) return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    mql.addEventListener('change', apply);
    return () => mql.removeEventListener('change', apply);
  }, [state.settings.theme]);

  function updateSettings(patch: Partial<AppSettings>) {
    setState((prev) => {
      const nextSettings = { ...prev.settings, ...patch };
      if (patch.dueDate && patch.dueDate !== prev.settings.dueDate) {
        const wk = calculateProgress(patch.dueDate).clampedWeek;
        setSelectedWeek(wk);
        const rel = findRelevantAppointment(wk, APPOINTMENT_TEMPLATES);
        if (rel) setExpandedAppointmentId(rel.template.id);
      }
      return { ...prev, settings: nextSettings };
    });
  }

  function handleOnboardingComplete(dueDate: string, nickname: string, units: UnitSystem) {
    const prog = calculateProgress(dueDate);
    setSelectedWeek(prog.clampedWeek);
    const rel = findRelevantAppointment(prog.clampedWeek, APPOINTMENT_TEMPLATES);
    if (rel) setExpandedAppointmentId(rel.template.id);
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        dueDate,
        nickname,
        units,
      },
    }));
  }

  function handleUpdateAppointmentLog(
    id: string,
    updater: (prev: AppointmentLog) => AppointmentLog
  ) {
    setState((prev) => {
      const current = getAppointmentLog(prev.appointmentLogs, id);
      const updated = {
        ...updater(current),
        updatedAt: new Date().toISOString(),
      };
      return {
        ...prev,
        appointmentLogs: {
          ...prev.appointmentLogs,
          [id]: updated,
        },
      };
    });
  }

  function handleAddCustomAppointment(title: string, weekNumber: number, visitDate: string): string {
    const id = `custom-apt-${Date.now()}`;
    setState((prev) => ({
      ...prev,
      customAppointments: [...prev.customAppointments, { id, title, weekNumber, visitDate }],
      appointmentLogs: {
        ...prev.appointmentLogs,
        [id]: {
          ...getAppointmentLog(prev.appointmentLogs, id),
          visitDate,
        },
      },
    }));
    return id;
  }

  function handleDeleteCustomAppointment(id: string) {
    setState((prev) => {
      const nextLogs = { ...prev.appointmentLogs };
      delete nextLogs[id];
      return {
        ...prev,
        customAppointments: prev.customAppointments.filter((c) => c.id !== id),
        appointmentLogs: nextLogs,
      };
    });
  }

  function handleToggleQuickTheme() {
    const next: ThemePreference = resolvedTheme === 'dark' ? 'light' : 'dark';
    updateSettings({ theme: next });
  }

  function handleToggleUnits() {
    updateSettings({
      units: state.settings.units === 'metric' ? 'imperial' : 'metric',
    });
  }

  function handleOpenAppointmentFromWeek(appointmentId: string) {
    setExpandedAppointmentId(appointmentId);
    setActiveTab('appointments');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (!state.settings.dueDate || !progress) {
    return (
      <OnboardingView
        initialUnits={state.settings.units}
        resolvedTheme={resolvedTheme}
        onCycleTheme={(next) => updateSettings({ theme: next })}
        onComplete={handleOnboardingComplete}
      />
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <div className="brand-mark">P2</div>
            <div className="brand-text">
              <div className="brand-title">{state.settings.nickname}</div>
              <div className="brand-sub">FIELD GUIDE · W{progress.clampedWeek}</div>
            </div>
          </div>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <button
              type="button"
              id="nav-desktop-week"
              className={`nav-tab ${activeTab === 'week' ? 'active' : ''}`}
              onClick={() => setActiveTab('week')}
            >
              <Cpu size={15} />
              This Week
            </button>
            <button
              type="button"
              id="nav-desktop-appointments"
              className={`nav-tab ${activeTab === 'appointments' ? 'active' : ''}`}
              onClick={() => setActiveTab('appointments')}
            >
              <CalendarCheck2 size={15} />
              Appointments
            </button>
          </nav>

          <div className="topbar-actions">
            <button
              type="button"
              id="quick-unit-toggle"
              className="unit-pill"
              aria-label="Toggle metric and imperial units"
              onClick={handleToggleUnits}
            >
              <span className={state.settings.units === 'metric' ? 'unit-active' : ''}>CM</span>
              <span>/</span>
              <span className={state.settings.units === 'imperial' ? 'unit-active' : ''}>IN</span>
            </button>

            <button
              type="button"
              id="quick-theme-toggle"
              className="icon-btn"
              aria-label="Toggle color theme"
              onClick={handleToggleQuickTheme}
            >
              {resolvedTheme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <button
              type="button"
              id="open-settings-btn"
              className="icon-btn"
              aria-label="Open settings"
              onClick={() => setSettingsOpen(true)}
            >
              <Settings size={17} />
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        {activeTab === 'week' ? (
          <WeekSpecView
            dueDate={state.settings.dueDate}
            nickname={state.settings.nickname}
            units={state.settings.units}
            progress={progress}
            selectedWeek={selectedWeek}
            appointmentLogs={state.appointmentLogs}
            onSelectWeek={setSelectedWeek}
            onOpenAppointment={handleOpenAppointmentFromWeek}
          />
        ) : (
          <AppointmentsView
            dueDate={state.settings.dueDate}
            currentWeek={progress.clampedWeek}
            appointmentLogs={state.appointmentLogs}
            customAppointments={state.customAppointments}
            expandedId={expandedAppointmentId}
            onChangeExpanded={setExpandedAppointmentId}
            onUpdateLog={handleUpdateAppointmentLog}
            onAddCustomAppointment={handleAddCustomAppointment}
            onDeleteCustomAppointment={handleDeleteCustomAppointment}
          />
        )}
      </main>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        <button
          type="button"
          id="nav-mobile-week"
          className={`mobile-nav-btn ${activeTab === 'week' ? 'active' : ''}`}
          onClick={() => setActiveTab('week')}
        >
          <Cpu size={18} />
          <span>This Week</span>
        </button>
        <button
          type="button"
          id="nav-mobile-appointments"
          className={`mobile-nav-btn ${activeTab === 'appointments' ? 'active' : ''}`}
          onClick={() => setActiveTab('appointments')}
        >
          <CalendarCheck2 size={18} />
          <span>Appointments</span>
        </button>
      </nav>

      {settingsOpen && (
        <SettingsModal
          state={state}
          onClose={() => setSettingsOpen(false)}
          onUpdateSettings={updateSettings}
          onImportState={(next) => {
            setState(next);
            if (next.settings.dueDate) {
              setSelectedWeek(calculateProgress(next.settings.dueDate).clampedWeek);
            }
          }}
          onResetAll={() => {
            setState(createInitialState());
            setActiveTab('week');
            setExpandedAppointmentId(APPOINTMENT_TEMPLATES[0].id);
          }}
        />
      )}
    </div>
  );
}

export default App;
