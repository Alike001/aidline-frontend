'use client';

import type { DonateMode } from '@/lib/donatePanel';

export function DonateModeToggle({
  mode,
  busy,
  onModeChange,
}: {
  mode: DonateMode;
  busy: boolean;
  onModeChange: (mode: DonateMode) => void;
}) {
  return (
    <div className="grid grid-cols-2 border border-rule">
      <button
        type="button"
        className={`py-2 text-sm font-medium ${mode === 'donate' ? 'bg-ink text-paper' : 'bg-paper text-ink-muted hover:text-ink'}`}
        onClick={() => onModeChange('donate')}
        disabled={busy}
      >
        Donate now
      </button>
      <button
        type="button"
        className={`border-l border-rule py-2 text-sm font-medium ${mode === 'pledge' ? 'bg-ink text-paper' : 'bg-paper text-ink-muted hover:text-ink'}`}
        onClick={() => onModeChange('pledge')}
        disabled={busy}
      >
        Pledge
      </button>
    </div>
  );
}
