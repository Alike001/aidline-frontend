'use client';

import { formatAmount, shortAddress } from '@/lib/format';

import { DonateAmountInput } from './DonateAmountInput';

export function PledgeFlow({
  input,
  onInputChange,
  fiatEstimate,
  invalid,
  restInput,
  restLabel,
  amount,
  allowance,
  address,
  campaignId,
  needsAllowance,
  busy,
  walletConnected,
  isWrongNetwork,
  onConnect,
}: {
  input: string;
  onInputChange: (value: string) => void;
  fiatEstimate: string | null;
  invalid: string | null;
  restInput: string;
  restLabel: string;
  amount: bigint | null;
  allowance: bigint | null;
  address: string | null;
  campaignId: string;
  needsAllowance: boolean;
  busy: boolean;
  walletConnected: boolean;
  isWrongNetwork: boolean;
  onConnect: () => Promise<void>;
}) {
  const hint =
    invalid && input
      ? invalid
      : 'Total amount you commit to this campaign. Tokens stay in your wallet and are pulled proportionally when milestones are approved.';

  return (
    <>
      <DonateAmountInput
        mode="pledge"
        input={input}
        onInputChange={onInputChange}
        fiatEstimate={fiatEstimate}
        invalid={invalid}
        hint={hint}
        restInput={restInput}
        restLabel={restLabel}
        busy={busy}
      />

      <dl className="mt-4 space-y-2 border-y border-rule py-3 text-xs text-ink-muted">
        <div className="flex justify-between gap-2">
          <dt>Donor wallet</dt>
          <dd className="figure text-ink">
            {address ? shortAddress(address, 5) : 'Connect wallet'}
          </dd>
        </div>
        <p className="text-[0.75rem]">
          Authorizes the pledge and keeps the approved token allowance ready.
        </p>
        <div className="flex justify-between gap-2 pt-1">
          <dt>Campaign ID</dt>
          <dd className="figure text-ink">#{campaignId}</dd>
        </div>
        <p className="text-[0.75rem]">
          The campaign that receives funds from your pledge as milestones are verified.
        </p>
        {allowance !== null && (
          <div className="flex justify-between gap-2 pt-1">
            <dt>Current token allowance</dt>
            <dd className="figure text-ink">{formatAmount(allowance)}</dd>
          </div>
        )}
      </dl>

      {walletConnected ? (
        needsAllowance ? (
          <button
            type="submit"
            className="btn btn-primary mt-5 w-full"
            disabled={busy || Boolean(invalid) || isWrongNetwork}
          >
            {amount ? `Approve ${formatAmount(amount)} allowance` : 'Approve allowance'}
          </button>
        ) : (
          <button
            type="submit"
            className="btn btn-primary mt-5 w-full"
            disabled={busy || Boolean(invalid) || isWrongNetwork}
          >
            {amount && !invalid ? `Create pledge (${formatAmount(amount)})` : 'Create pledge'}
          </button>
        )
      ) : (
        <button
          type="button"
          className="btn btn-primary mt-5 w-full"
          onClick={() => void onConnect()}
        >
          Connect wallet to pledge
        </button>
      )}
    </>
  );
}
