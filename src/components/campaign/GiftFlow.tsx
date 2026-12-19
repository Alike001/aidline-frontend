'use client';

import { RESERVE_EXPLANATION } from '@/lib/donationReserve';
import { formatAmount } from '@/lib/format';

import { DonateAmountInput } from './DonateAmountInput';

export function GiftFlow({
  input,
  onInputChange,
  fiatEstimate,
  invalid,
  restInput,
  restLabel,
  remaining,
  nativeToken,
  amount,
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
  remaining: bigint;
  nativeToken: boolean;
  amount: bigint | null;
  busy: boolean;
  walletConnected: boolean;
  isWrongNetwork: boolean;
  onConnect: () => Promise<void>;
}) {
  const hint =
    invalid && input
      ? invalid
      : `Held in escrow until a verifier confirms each milestone. Up to ${formatAmount(remaining)} still needed.${nativeToken ? ` ${RESERVE_EXPLANATION}` : ''}`;

  return (
    <>
      <DonateAmountInput
        mode="donate"
        input={input}
        onInputChange={onInputChange}
        fiatEstimate={fiatEstimate}
        invalid={invalid}
        hint={hint}
        restInput={restInput}
        restLabel={restLabel}
        busy={busy}
      />

      {walletConnected ? (
        <button
          type="submit"
          className="btn btn-primary mt-5 w-full"
          disabled={busy || Boolean(invalid) || isWrongNetwork}
        >
          {amount && !invalid
            ? `Donate ${formatAmount(amount)}${fiatEstimate ? ` (${fiatEstimate})` : ''}`
            : 'Donate'}
        </button>
      ) : (
        <button
          type="button"
          className="btn btn-primary mt-5 w-full"
          onClick={() => void onConnect()}
        >
          Connect wallet to donate
        </button>
      )}
    </>
  );
}
