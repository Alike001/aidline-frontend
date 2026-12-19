'use client';

import { config } from '@/lib/config';
import { DONATE_PRESETS, type DonateMode } from '@/lib/donatePanel';

export function DonateAmountInput({
  mode,
  input,
  onInputChange,
  fiatEstimate,
  invalid,
  hint,
  restInput,
  restLabel,
  busy,
}: {
  mode: DonateMode;
  input: string;
  onInputChange: (value: string) => void;
  fiatEstimate: string | null;
  invalid: string | null;
  hint: string;
  restInput: string;
  restLabel: string;
  busy: boolean;
}) {
  return (
    <>
      <div className="flex items-center justify-between">
        <label htmlFor="amount" className="label">
          {mode === 'donate' ? 'Amount' : 'Pledged amount'}
        </label>
        {fiatEstimate && (
          <span className="figure font-mono text-xs text-ink-muted">{fiatEstimate}</span>
        )}
      </div>
      <div className="flex">
        <input
          id="amount"
          inputMode="decimal"
          autoComplete="off"
          className="field figure rounded-r-none text-lg"
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          aria-invalid={Boolean(invalid)}
          aria-describedby="amount-hint"
          disabled={busy}
        />
        <span className="figure flex items-center border border-l-0 border-rule bg-paper-sunk px-3 text-ink-muted">
          {config.tokenSymbol}
        </span>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {DONATE_PRESETS.map((p) => (
          <button
            key={p}
            type="button"
            className={`figure border px-3 py-1 text-[0.8125rem] ${input === p ? 'border-ink text-ink' : 'border-rule text-ink-soft hover:border-ink'}`}
            onClick={() => onInputChange(p)}
            disabled={busy}
          >
            {p}
          </button>
        ))}
        {mode === 'donate' && (
          <button
            type="button"
            className={`figure border px-3 py-1 text-[0.8125rem] ${input === restInput ? 'border-ink text-ink' : 'border-rule text-ink-soft hover:border-ink'}`}
            onClick={() => onInputChange(restInput)}
            disabled={busy}
          >
            Give the rest ({restLabel})
          </button>
        )}
      </div>
      <p id="amount-hint" className={`hint ${invalid && input ? 'text-danger' : ''}`}>
        {hint}
      </p>
    </>
  );
}
