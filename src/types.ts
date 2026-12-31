export type UnitSystem = 'metric' | 'imperial';
export type ThemePreference = 'system' | 'dark' | 'light';
export type ComparisonCategory =
  | 'HANDHELD'
  | 'CONSOLE'
  | 'PC HARDWARE'
  | 'RETRO'
  | 'PERIPHERAL'
  | 'EVERYDAY TECH';

export type GadgetIconId =
  | 'gb_power_led'
  | 'gb_start_select'
  | 'face_button'
  | 'microsd'
  | 'keycap'
  | 'thumbstick'
  | 'switch_cart'
  | 'smartwatch'
  | 'ps1_memcard'
  | 'gb_cart'
  | 'gba_sp'
  | 'joycon'
  | 'n64_cart'
  | 'snes_cart'
  | 'gameboy_dmg'
  | 'dualsense'
  | 'switch_console'
  | 'tablet'
  | 'ps1_console'
  | 'n64_console'
  | 'steam_deck'
  | 'macbook_air'
  | 'ps3_launch'
  | 'ps5_slim'
  | 'fight_stick'
  | 'ps5_launch'
  | 'laptop_16'
  | 'genesis_cd'
  | 'portable_monitor'
  | 'keyboard_full'
  | 'mousepad_xl'
  | 'tech_backpack'
  | 'arcade_deck_2p'
  | 'wii_balance'
  | 'soundbar'
  | 'retro_crt'
  | 'gaming_monitor';

export interface WeekSpec {
  week: number;
  trimester: 1 | 2 | 3;
  lengthCm: number;
  weightG: number;
  measurementBasis: 'CRL' | 'Full Length';
  objectName: string;
  category: ComparisonCategory;
  scaleNote: string;
  weightNote?: string;
  iconId: GadgetIconId;
  babyBuildLog: string[];
  momUpdate: string;
  dadTip: string;
}

export interface AppointmentTemplate {
  id: string;
  weekStart: number;
  weekEnd: number;
  windowLabel: string;
  title: string;
  subtitle: string;
  whatToExpect: string[];
  defaultQuestions: { id: string; text: string }[];
}

export interface CustomQuestion {
  id: string;
  text: string;
  asked: boolean;
}

export interface AppointmentLog {
  completed: boolean;
  visitDate: string; // YYYY-MM-DD or ''
  heartRateBpm: string;
  notes: string;
  checkedDefaultIds: string[];
  customQuestions: CustomQuestion[];
  updatedAt?: string;
}

export interface CustomAppointment {
  id: string;
  title: string;
  weekNumber: number;
  visitDate: string;
}

export interface AppSettings {
  dueDate: string | null; // YYYY-MM-DD
  nickname: string;
  units: UnitSystem;
  theme: ThemePreference;
}

export interface AppState {
  version: 1;
  settings: AppSettings;
  appointmentLogs: Record<string, AppointmentLog>;
  customAppointments: CustomAppointment[];
}
