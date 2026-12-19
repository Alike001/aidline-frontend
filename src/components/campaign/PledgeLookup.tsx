'use client';

export function PledgeLookup({
  lookupId,
  onLookupIdChange,
  lookupError,
  busy,
  onCheck,
}: {
  lookupId: string;
  onLookupIdChange: (value: string) => void;
  lookupError: string | null;
  busy: boolean;
  onCheck: () => Promise<void>;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor="pledge-lookup" className="text-xs text-ink-muted">
        Have an existing pledge ID?
      </label>
      <div className="flex gap-2">
        <input
          id="pledge-lookup"
          inputMode="numeric"
          placeholder="Pledge ID (e.g. 1)"
          className="field figure py-1.5 text-sm"
          value={lookupId}
          onChange={(e) => onLookupIdChange(e.target.value)}
          disabled={busy}
        />
        <button
          type="button"
          className="btn py-1.5 text-sm"
          onClick={() => void onCheck()}
          disabled={busy || !lookupId.trim()}
        >
          Check
        </button>
      </div>
      {lookupError && <p className="text-xs text-danger">{lookupError}</p>}
    </div>
  );
}
