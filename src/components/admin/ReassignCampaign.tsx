'use client';

import type { Verifier } from '@/lib/api';
import { shortAddress } from '@/lib/format';

import type { AdminAction } from './useAdminVerifierTools';

export function ReassignCampaign({
  verifiers,
  reassignCampaignId,
  onCampaignIdChange,
  reassignTo,
  onReassignToChange,
  busy,
  lastAction,
  onReassign,
}: {
  verifiers: Verifier[] | null;
  reassignCampaignId: string;
  onCampaignIdChange: (value: string) => void;
  reassignTo: string;
  onReassignToChange: (value: string) => void;
  busy: boolean;
  lastAction: AdminAction;
  onReassign: () => Promise<void>;
}) {
  return (
    <section className="border-t border-rule pt-8 max-w-xl">
      <h2 className="text-[1.5rem]">Reassign a Campaign</h2>
      <p className="mt-2 text-sm text-ink-muted">
        Move an open campaign to another registered verifier, for example after its verifier was
        removed or has gone quiet.
      </p>
      <form
        className="mt-4 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          void onReassign();
        }}
      >
        <div>
          <label className="label" htmlFor="reassign-campaign">
            Campaign id
          </label>
          <input
            id="reassign-campaign"
            className="field font-mono"
            inputMode="numeric"
            pattern="^[0-9]+$"
            required
            value={reassignCampaignId}
            onChange={(e) => onCampaignIdChange(e.target.value)}
            disabled={busy}
          />
        </div>
        <div>
          <label className="label" htmlFor="reassign-verifier">
            New verifier
          </label>
          <select
            id="reassign-verifier"
            className="field"
            required
            value={reassignTo}
            onChange={(e) => onReassignToChange(e.target.value)}
            disabled={busy || !verifiers?.length}
          >
            <option value="">Choose a registered verifier</option>
            {verifiers?.map((v) => (
              <option key={v.address} value={v.address}>
                {(v.orgName ?? 'Unnamed verifier') + ' · ' + shortAddress(v.address, 6)}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={busy || !reassignCampaignId.trim() || !reassignTo}
        >
          {busy && lastAction === 'reassign' ? 'Reassigning...' : 'Reassign campaign'}
        </button>
      </form>
    </section>
  );
}
