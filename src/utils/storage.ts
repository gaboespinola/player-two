import type { AppointmentLog, AppState } from '../types';

export const STORAGE_KEY = 'player_two_state_v1';

export const DEFAULT_APPOINTMENT_LOG: AppointmentLog = {
  completed: false,
  visitDate: '',
  heartRateBpm: '',
  notes: '',
  checkedDefaultIds: [],
  customQuestions: [],
};

export function createInitialState(): AppState {
  return {
    version: 1,
    settings: {
      dueDate: null,
      nickname: 'Player Two',
      units: 'metric',
      theme: 'system',
    },
    appointmentLogs: {},
    customAppointments: [],
  };
}

export function loadAppState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const base = createInitialState();
    return {
      version: 1,
      settings: {
        dueDate:
          typeof parsed.settings?.dueDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(parsed.settings.dueDate)
            ? parsed.settings.dueDate
            : null,
        nickname:
          typeof parsed.settings?.nickname === 'string' && parsed.settings.nickname.trim()
            ? parsed.settings.nickname
            : base.settings.nickname,
        units: parsed.settings?.units === 'imperial' ? 'imperial' : 'metric',
        theme:
          parsed.settings?.theme === 'dark' || parsed.settings?.theme === 'light'
            ? parsed.settings.theme
            : 'system',
      },
      appointmentLogs:
        parsed.appointmentLogs && typeof parsed.appointmentLogs === 'object'
          ? parsed.appointmentLogs
          : {},
      customAppointments: Array.isArray(parsed.customAppointments)
        ? parsed.customAppointments
        : [],
    };
  } catch {
    return createInitialState();
  }
}

export function saveAppState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors in private browsing modes
  }
}

export function getAppointmentLog(
  logs: Record<string, AppointmentLog>,
  id: string
): AppointmentLog {
  const existing = logs[id];
  if (!existing) return { ...DEFAULT_APPOINTMENT_LOG, checkedDefaultIds: [], customQuestions: [] };
  return {
    completed: Boolean(existing.completed),
    visitDate: existing.visitDate || '',
    heartRateBpm: existing.heartRateBpm || '',
    notes: existing.notes || '',
    checkedDefaultIds: Array.isArray(existing.checkedDefaultIds) ? existing.checkedDefaultIds : [],
    customQuestions: Array.isArray(existing.customQuestions) ? existing.customQuestions : [],
    updatedAt: existing.updatedAt,
  };
}

export function parseImportedState(jsonText: string): AppState | null {
  try {
    const parsed = JSON.parse(jsonText) as Partial<AppState>;
    if (!parsed || typeof parsed !== 'object' || !parsed.settings) {
      return null;
    }
    const base = createInitialState();
    return {
      version: 1,
      settings: {
        dueDate:
          typeof parsed.settings.dueDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(parsed.settings.dueDate)
            ? parsed.settings.dueDate
            : null,
        nickname:
          typeof parsed.settings.nickname === 'string' && parsed.settings.nickname.trim()
            ? parsed.settings.nickname
            : base.settings.nickname,
        units: parsed.settings.units === 'imperial' ? 'imperial' : 'metric',
        theme:
          parsed.settings.theme === 'dark' || parsed.settings.theme === 'light'
            ? parsed.settings.theme
            : 'system',
      },
      appointmentLogs:
        parsed.appointmentLogs && typeof parsed.appointmentLogs === 'object'
          ? parsed.appointmentLogs
          : {},
      customAppointments: Array.isArray(parsed.customAppointments)
        ? parsed.customAppointments
        : [],
    };
  } catch {
    return null;
  }
}
