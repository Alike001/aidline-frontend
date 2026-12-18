'use client';

import { explorer } from '@/lib/config';
import { formatAmount, shortAddress } from '@/lib/format';
import type { SponsorMatch } from '@/lib/api';
import { TxLink } from '@/components/ui/TxLink';

interface SponsorMatchesProps {
  matches: SponsorMatch[];
  isLoading?: boolean;
  error?: string | null;
}

export function SponsorMatches({ matches, isLoading, error }: SponsorMatchesProps) {
  if (error) {
    return null;
  }

  if (isLoading) {
    return (
      <section className="border-l-2 border-ink pl-4">
        <p className="kicker">Recent matches</p>
        <p className="mt-3 text-sm text-ink-muted">Loading...</p>
      </section>
    );
  }

  if (!matches || matches.length === 0) {
    return null;
  }

  return (
    <section className="border-l-2 border-ink pl-4">
      <p className="kicker">Recent matches</p>
      <ul className="mt-4 space-y-3 border-t border-rule pt-3">
        {matches.map((match) => (
          <li key={match.txHash} className="text-sm">
            <div className="flex justify-between gap-4 pb-3 border-b border-rule last:border-b-0">
              <div>
                <p className="text-ink-muted">
                  <a
                    href={explorer.account(match.donor)}
                    target="_blank"
                    rel="noreferrer"
                    className="link figure"
                  >
                    {shortAddress(match.donor, 5)}
                  </a>
                </p>
                <div className="mt-1 flex gap-2">
                  <span className="text-ink">+{formatAmount(match.matched)}</span>
                  <span className="text-ink-muted">matched</span>
                </div>
              </div>
              <TxLink hash={match.txHash} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
