'use client';

import { explorer } from '@/lib/config';
import { formatAmount, shortAddress } from '@/lib/format';
import type { Pledge } from '@/lib/api';

interface PledgesListProps {
  pledges: Pledge[];
  totalPledged: string;
  isLoading?: boolean;
  error?: string | null;
}

export function PledgesList({ pledges, totalPledged, isLoading, error }: PledgesListProps) {
  if (error) {
    return null;
  }

  if (isLoading) {
    return (
      <section>
        <p className="kicker">Pledges</p>
        <p className="mt-3 text-sm text-ink-muted">Loading...</p>
      </section>
    );
  }

  if (!pledges || pledges.length === 0) {
    return null;
  }

  const totalAmount = pledges.reduce((sum, p) => sum + BigInt(p.amount), 0n);

  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-rule pb-4">
        <p className="kicker">Pledges</p>
        <p className="figure text-sm text-ink">Total: {formatAmount(totalAmount)}</p>
      </div>
      <ul className="mt-4 space-y-3 border-t border-rule pt-3">
        {pledges.map((pledge, i) => (
          <li key={`${pledge.donor}-${i}`} className="text-sm py-2">
            <div className="flex justify-between gap-4">
              <a
                href={explorer.account(pledge.donor)}
                target="_blank"
                rel="noreferrer"
                className="link figure text-ink-muted"
              >
                {shortAddress(pledge.donor, 5)}
              </a>
              <p className="figure text-ink">{formatAmount(pledge.amount)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
