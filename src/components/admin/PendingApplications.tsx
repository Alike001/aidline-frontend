'use client';

import { Notice } from '@/components/ui/Notice';
import type { VerifierApplication } from '@/lib/api';
import { explorer } from '@/lib/config';

export function PendingApplications({
  applications,
  loading,
  applicationsFailed,
  busy,
  activeAddress,
  onRetry,
  onRegister,
}: {
  applications: VerifierApplication[];
  loading: boolean;
  applicationsFailed: boolean;
  busy: boolean;
  activeAddress: string | null;
  onRetry: () => Promise<void>;
  onRegister: (address: string) => Promise<void>;
}) {
  return (
    <section className="border-t border-rule pt-8">
      <h2 className="text-[1.75rem]">Pending Verifier Applications</h2>
      <p className="mt-2 text-sm text-ink-muted">
        Organizations that have submitted a verification request. Registering grants on-chain
        verification privileges.
      </p>

      {applicationsFailed ? (
        <div className="mt-6 space-y-4">
          <Notice title="Applications could not be loaded" tone="danger">
            The Aidline API is not responding or rejected the request.
          </Notice>
          <button type="button" className="btn btn-secondary" onClick={() => void onRetry()}>
            Retry
          </button>
        </div>
      ) : loading ? (
        <p className="mt-6 py-6 text-ink-muted">Loading pending applications...</p>
      ) : applications.length === 0 ? (
        <div className="mt-6 border-y border-rule py-8">
          <p className="text-ink-muted">No pending verifier applications found.</p>
        </div>
      ) : (
        <ul className="mt-6 divide-y divide-rule border-y border-rule">
          {applications.map((app) => {
            const isProcessing = busy && activeAddress === app.address;
            return (
              <li key={app.address} className="py-6 grid gap-4 lg:grid-cols-[1fr_auto]">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h3 className="font-serif text-xl text-ink">{app.orgName}</h3>
                    <span className="text-sm text-ink-muted">{app.country}</span>
                  </div>
                  <p className="text-[0.9375rem] text-ink-soft max-w-3xl">{app.description}</p>
                  <div className="flex flex-wrap gap-4 text-xs figure text-ink-muted">
                    <span>
                      Address:{' '}
                      <a
                        href={explorer.account(app.address)}
                        target="_blank"
                        rel="noreferrer"
                        className="link font-mono text-ink"
                      >
                        {app.address}
                      </a>
                    </span>
                    {app.website && (
                      <a href={app.website} target="_blank" rel="noreferrer" className="link">
                        Website
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-start lg:justify-end">
                  <button
                    type="button"
                    className="btn btn-primary"
                    disabled={busy}
                    onClick={() => void onRegister(app.address)}
                  >
                    {isProcessing ? 'Registering...' : 'Register as Verifier'}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
