'use client';

import { Notice } from '@/components/ui/Notice';
import { shortAddress } from '@/lib/format';

export function AdminAccessNotice({
  isConnected,
  isAdmin,
  adminLoading,
  adminAddress,
  address,
  onConnect,
}: {
  isConnected: boolean;
  isAdmin: boolean;
  adminLoading: boolean;
  adminAddress: string | null;
  address: string | null;
  onConnect: () => Promise<void>;
}) {
  return (
    <>
      {!isConnected && (
        <div className="mt-8 border-y border-rule py-10">
          <Notice title="Wallet disconnected">
            Connect the Aidline admin wallet to review pending verifier applications and register
            verifiers on chain.
          </Notice>
          <button type="button" className="btn btn-primary mt-6" onClick={() => void onConnect()}>
            Connect wallet
          </button>
        </div>
      )}

      {isConnected && !isAdmin && !adminLoading && (
        <div className="mt-8">
          <Notice title="Unauthorized wallet" tone="danger">
            {adminAddress ? (
              <>
                The connected wallet (
                <span className="font-mono">{shortAddress(address ?? '', 6)}</span>) is not
                configured as the Aidline admin. Please switch to the authorized admin wallet to
                manage verifier registrations.
              </>
            ) : (
              <>
                No admin address is configured on the contract or in the environment. Admin tools
                are unavailable.
              </>
            )}
          </Notice>
        </div>
      )}
    </>
  );
}
