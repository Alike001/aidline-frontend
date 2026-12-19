'use client';

import { Notice } from '@/components/ui/Notice';
import type { Verifier } from '@/lib/api';

import type { AdminAction } from './useAdminVerifierTools';

export function RegisteredVerifiers({
  verifiers,
  verifiersFailed,
  busy,
  lastAction,
  activeAddress,
  confirmingRemove,
  onConfirmingRemoveChange,
  onRemove,
}: {
  verifiers: Verifier[] | null;
  verifiersFailed: boolean;
  busy: boolean;
  lastAction: AdminAction;
  activeAddress: string | null;
  confirmingRemove: string | null;
  onConfirmingRemoveChange: (address: string | null) => void;
  onRemove: (address: string) => Promise<void>;
}) {
  return (
    <section className="border-t border-rule pt-8">
      <h2 className="text-[1.75rem]">Registered Verifiers</h2>
      <p className="mt-2 text-sm text-ink-muted">
        Removing a verifier stops them approving milestones. Campaigns assigned to them freeze until
        you reassign them below or they are cancelled.
      </p>
      {verifiersFailed ? (
        <div className="mt-6">
          <Notice title="Verifiers could not be loaded" tone="danger">
            The Aidline API is not responding.
          </Notice>
        </div>
      ) : verifiers === null ? (
        <p className="mt-6 py-6 text-ink-muted">Loading registered verifiers...</p>
      ) : verifiers.length === 0 ? (
        <div className="mt-6 border-y border-rule py-8">
          <p className="text-ink-muted">No verifiers are registered yet.</p>
        </div>
      ) : (
        <ul className="mt-6 divide-y divide-rule border-y border-rule">
          {verifiers.map((v) => {
            const name = v.orgName ?? 'Unnamed verifier';
            const isRemoving = busy && lastAction === 'remove' && activeAddress === v.address;
            return (
              <li
                key={v.address}
                className="grid gap-3 py-5 sm:grid-cols-[1fr_auto] sm:items-center"
              >
                <div>
                  <p className="font-serif text-lg text-ink">{name}</p>
                  <p className="figure text-xs text-ink-muted">{v.address}</p>
                </div>
                {confirmingRemove === v.address ? (
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-sm text-ink">Remove {name}?</span>
                    <button
                      type="button"
                      className="btn btn-primary"
                      disabled={busy}
                      onClick={() => void onRemove(v.address)}
                    >
                      Yes, remove
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => onConfirmingRemoveChange(null)}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    disabled={busy}
                    onClick={() => onConfirmingRemoveChange(v.address)}
                  >
                    {isRemoving ? 'Removing...' : 'Remove'}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
