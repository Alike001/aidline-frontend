'use client';

import { explorer } from '@/lib/config';
import { formatAmount, formatDate, shortAddress } from '@/lib/format';
import type { Refund } from '@/lib/api';
import { TxLink } from '@/components/ui/TxLink';

interface RefundsListProps {
  refunds: Refund[];
  isLoading?: boolean;
  error?: string | null;
}

export function RefundsList({ refunds, isLoading, error }: RefundsListProps) {
  if (error) {
    return null;
  }

  if (isLoading) {
    return (
      <section>
        <p className="kicker">Refunds</p>
        <p className="mt-3 text-sm text-ink-muted">Loading...</p>
      </section>
    );
  }

  if (!refunds || refunds.length === 0) {
    return null;
  }

  return (
    <section>
      <p className="kicker">Refunds claimed</p>
      <ul className="mt-4 border-t border-rule">
        {refunds.map((refund) => (
          <li
            key={refund.txHash}
            className="grid gap-2 border-b border-rule py-5 md:grid-cols-[1fr_auto] md:gap-8"
          >
            <div>
              <p className="text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-ink-muted">
                <a
                  href={explorer.account(refund.donor)}
                  target="_blank"
                  rel="noreferrer"
                  className="link figure"
                >
                  {shortAddress(refund.donor, 5)}
                </a>
                <span className="text-rule"> / </span>
                <time dateTime={refund.createdAt}>{formatDate(refund.createdAt)}</time>
              </p>
              <p className="mt-1 text-ink-muted">Reclaimed</p>
            </div>
            <div className="md:text-right">
              <p className="figure text-ink">{formatAmount(refund.amount)}</p>
              <TxLink hash={refund.txHash} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
