'use client';

import { formatAmount } from '@/lib/format';
import { pledgeStatusLabel } from '@/lib/donatePanel';
import type { Pledge } from '@/lib/stellar/balance';

export function PledgeSummary({
  pledges,
  busy,
  onCancel,
}: {
  pledges: Pledge[];
  busy: boolean;
  onCancel: (pledgeId: string) => Promise<void>;
}) {
  return (
    <div className="space-y-3">
      <p className="kicker">Your pledges</p>
      <ul className="space-y-3">
        {pledges.map((p) => {
          const remaining = p.pledgedAmount - p.pulledAmount;
          const status = pledgeStatusLabel(p);
          return (
            <li key={p.pledgeId} className="border border-rule p-3 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="figure font-medium text-ink">Pledge #{p.pledgeId}</span>
                <span className="kicker text-ink-muted">{status}</span>
              </div>
              <dl className="mt-2 space-y-1 text-xs text-ink-muted">
                <div className="flex justify-between">
                  <dt>Pledged</dt>
                  <dd className="figure text-ink">{formatAmount(p.pledgedAmount)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Pulled so far</dt>
                  <dd className="figure text-ink">{formatAmount(p.pulledAmount)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Remaining</dt>
                  <dd className="figure text-ink">
                    {formatAmount(remaining > 0n ? remaining : 0n)}
                  </dd>
                </div>
              </dl>
              {p.active && remaining > 0n && (
                <button
                  type="button"
                  className="mt-3 text-xs text-ink-muted underline hover:text-ink"
                  disabled={busy}
                  onClick={() => void onCancel(p.pledgeId)}
                >
                  Cancel pledge
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
