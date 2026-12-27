import { useRef, useState } from 'react';
import { Download, RotateCcw, Upload, WifiOff, X } from 'lucide-react';
import type { AppSettings, AppState, ThemePreference, UnitSystem } from '../types';
import { parseImportedState } from '../utils/storage';

interface Props {
  state: AppState;
  onClose: () => void;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onImportState: (next: AppState) => void;
  onResetAll: () => void;
}

export function SettingsModal({
  state,
  onClose,
  onUpdateSettings,
  onImportState,
  onResetAll,
}: Props) {
  const [dueDate, setDueDate] = useState(state.settings.dueDate || '');
  const [nickname, setNickname] = useState(state.settings.nickname);
  const [confirmReset, setConfirmReset] = useState(false);
  const [importFeedback, setImportFeedback] = useState<{ text: string; isError: boolean } | null>(
    null
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  function handleSaveCore(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) return;
    onUpdateSettings({
      dueDate,
      nickname: nickname.trim() || 'Player Two',
    });
    onClose();
  }

  function handleExport() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `player-two-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setImportFeedback({ text: 'Backup JSON downloaded.', isError: false });
  }

  function handleImportFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = parseImportedState(String(reader.result || ''));
      if (!parsed) {
        setImportFeedback({ text: 'Could not read backup file. Check JSON format.', isError: true });
        return;
      }
      onImportState(parsed);
      setImportFeedback({ text: 'Backup restored successfully.', isError: false });
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  const themes: { value: ThemePreference; label: string }[] = [
    { value: 'system', label: 'System' },
    { value: 'dark', label: 'Dark' },
    { value: 'light', label: 'Light' },
  ];

  const unitOptions: { value: UnitSystem; label: string }[] = [
    { value: 'metric', label: 'Metric (cm / g)' },
    { value: 'imperial', label: 'Imperial (in / lb)' },
  ];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <h2 id="settings-modal-title" className="modal-title">
            Field Guide Settings
          </h2>
          <button
            type="button"
            id="close-settings-btn"
            className="icon-btn"
            aria-label="Close settings"
            onClick={onClose}
          >
            <X size={17} />
          </button>
        </div>

        <form onSubmit={handleSaveCore}>
          <div className="field-group" style={{ marginTop: 0 }}>
            <label htmlFor="settings-due-date" className="field-label">
              Estimated Due Date
            </label>
            <input
              id="settings-due-date"
              type="date"
              className="text-input"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              required
            />
          </div>

          <div className="field-group">
            <label htmlFor="settings-nickname" className="field-label">
              Baby Codename
            </label>
            <input
              id="settings-nickname"
              type="text"
              maxLength={28}
              className="text-input"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
            />
          </div>

          <button type="submit" id="settings-save-btn" className="primary-btn">
            Save Changes
          </button>
        </form>

        <hr className="modal-divider" />

        <div className="field-group" style={{ marginTop: 0 }}>
          <span className="field-label">Measurement Units</span>
          <div className="segmented">
            {unitOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                id={`settings-unit-${opt.value}`}
                className={`segmented-btn ${state.settings.units === opt.value ? 'active' : ''}`}
                onClick={() => onUpdateSettings({ units: opt.value })}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="field-group">
          <span className="field-label">Color Theme</span>
          <div className="segmented">
            {themes.map((t) => (
              <button
                key={t.value}
                type="button"
                id={`settings-theme-${t.value}`}
                className={`segmented-btn ${state.settings.theme === t.value ? 'active' : ''}`}
                onClick={() => onUpdateSettings({ theme: t.value })}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <hr className="modal-divider" />

        <div>
          <span className="field-label">Local Backup (Offline Storage)</span>
          <div className="backup-row">
            <button type="button" id="export-backup-btn" className="secondary-btn" onClick={handleExport}>
              <Download size={14} />
              Export JSON
            </button>
            <button
              type="button"
              id="import-backup-btn"
              className="secondary-btn"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={14} />
              Import JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              style={{ display: 'none' }}
              onChange={handleImportFile}
            />
          </div>
          {importFeedback && (
            <div className={`status-note ${importFeedback.isError ? 'error' : ''}`}>
              {importFeedback.text}
            </div>
          )}
        </div>

        <hr className="modal-divider" />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          {!confirmReset ? (
            <button
              type="button"
              id="reset-trigger-btn"
              className="secondary-btn"
              onClick={() => setConfirmReset(true)}
            >
              <RotateCcw size={14} />
              Reset Local Data
            </button>
          ) : (
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                id="reset-confirm-btn"
                className="danger-btn"
                onClick={() => {
                  onResetAll();
                  onClose();
                }}
              >
                Confirm Wipe
              </button>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setConfirmReset(false)}
              >
                Cancel
              </button>
            </div>
          )}

          <span className="offline-chip" style={{ marginTop: 0 }}>
            <WifiOff size={13} />
            100% Local
          </span>
        </div>
      </div>
    </div>
  );
}
