'use client';

import type { Pledge } from '@/lib/stellar/balance';

import { PledgeSummary } from './PledgeSummary';

export function FullyFundedNotice({
  pledges,
  busy,
  onCancel,
}: {
  pledges: Pledge[];
  busy: boolean;
  onCancel: (pledgeId: string) => Promise<void>;
}) {
  return (
    <div className="space-y-6">
      <p className="text-[0.9375rem]">
        This campaign is fully funded. The rest of its funds are released as milestones are
        verified.
      </p>
      {pledges.length > 0 && <PledgeSummary pledges={pledges} busy={busy} onCancel={onCancel} />}
    </div>
  );
}
