'use client';

import { useCallback, useEffect, useState } from 'react';

import { TxStatus } from '@/components/ui/TxStatus';
import { useWallet } from '@/components/wallet/WalletProvider';
import { api, ApiError, type CampaignDetail, type CampaignWebhook } from '@/lib/api';
import { config } from '@/lib/config';
import { aidline } from '@/lib/stellar/tx';
import { PAUSED_REASON, useContractPaused } from '@/lib/useContractPaused';
import { useTx } from '@/lib/useTx';

/** Lets the campaign creator stop a campaign, which opens refunds for donors. */
export function CreatorPanel({ campaign }: { campaign: CampaignDetail }) {
  const { address, sign, isWrongNetwork } = useWallet();
  const { state, run, busy } = useTx();
  const paused = useContractPaused();
  const [confirming, setConfirming] = useState(false);
  const [webhooks, setWebhooks] = useState<CampaignWebhook[] | null>(null);
  const [webhookUrl, setWebhookUrl] = useState('');
  const [webhookError, setWebhookError] = useState<string | null>(null);
  const [webhookBusy, setWebhookBusy] = useState(false);

  const isCreator = address === campaign.creator;

  const loadWebhooks = useCallback(async () => {
    if (!isCreator) return;
    try {
      const res = await api.webhooks(campaign.id);
      setWebhooks(res.items ?? []);
    } catch {
      setWebhooks([]);
    }
  }, [campaign.id, isCreator]);

  useEffect(() => {
    void loadWebhooks();
  }, [loadWebhooks]);

  async function addWebhook() {
    setWebhookError(null);
    setWebhookBusy(true);
    try {
      await api.addWebhook(campaign.id, webhookUrl.trim());
      setWebhookUrl('');
      await loadWebhooks();
    } catch (err) {
      const issues = err instanceof ApiError ? err.issues : [];
      const issue = issues.find((i) => i.path.includes('url') || i.path === '') ?? issues[0];
      setWebhookError(issue?.message ?? (err instanceof Error ? err.message : 'Could not add URL'));
    } finally {
      setWebhookBusy(false);
    }
  }

  async function removeWebhook(id: string) {
    setWebhookError(null);
    setWebhookBusy(true);
    try {
      await api.removeWebhook(campaign.id, id);
      await loadWebhooks();
    } catch (err) {
      setWebhookError(err instanceof Error ? err.message : 'Could not remove URL');
    } finally {
      setWebhookBusy(false);
    }
  }

  if (!isCreator || campaign.status !== 'active') return null;

  return (
    <section className="border-t border-rule pt-5">
      <p className="kicker">You created this campaign</p>
      {!confirming ? (
        <button
          type="button"
          className="link mt-3 text-[0.9375rem]"
          onClick={() => setConfirming(true)}
        >
          Cancel campaign
        </button>
      ) : (
        <div className="mt-3">
          <p className="text-[0.9375rem]">
            Cancelling stops donations and approvals for good. Donors can then reclaim everything
            that has not been released. This cannot be undone.
          </p>
          <div className="mt-4 flex gap-3">
            <button
              type="button"
              className="btn btn-primary"
              disabled={busy || isWrongNetwork || paused}
              onClick={() =>
                void run(
                  (on) => aidline.cancelCampaign(address, campaign.id, sign, on),
                  async () => (await api.campaign(campaign.id)).status === 'cancelled',
                )
              }
            >
              Yes, cancel it
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setConfirming(false)}
              disabled={busy}
            >
              Keep it open
            </button>
          </div>
          {isWrongNetwork && (
            <p className="mt-2 text-xs text-danger" role="status">
              Switch your wallet to {config.network} to continue.
            </p>
          )}
          {paused && (
            <p className="mt-2 text-xs text-danger" role="status">
              {PAUSED_REASON}
            </p>
          )}
        </div>
      )}
      <TxStatus
        state={state}
        success="Campaign cancelled. Donors can now reclaim their unspent share."
      />

      <div className="mt-8 border-t border-rule pt-5">
        <p className="kicker">Notifications</p>
        <p className="mt-2 text-[0.9375rem] text-ink-muted">
          Get a webhook when a milestone is released.
        </p>
        <div className="mt-3 flex flex-wrap items-start gap-2">
          <div className="min-w-0 flex-1">
            <label htmlFor="webhook-url" className="sr-only">
              Webhook URL
            </label>
            <input
              id="webhook-url"
              type="url"
              value={webhookUrl}
              onChange={(e) => {
                setWebhookUrl(e.target.value);
                setWebhookError(null);
              }}
              placeholder="https://example.org/hooks/aidline"
              className="w-full border border-rule bg-paper px-3 py-2 text-[0.9375rem]"
              disabled={webhookBusy}
            />
            {webhookError && (
              <p className="mt-1 text-xs text-danger" role="alert">
                {webhookError}
              </p>
            )}
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            disabled={webhookBusy || webhookUrl.trim() === ''}
            onClick={() => void addWebhook()}
          >
            Add
          </button>
        </div>
        {webhooks && webhooks.length > 0 && (
          <ul className="mt-4 space-y-3">
            {webhooks.map((w) => (
              <li key={w.id} className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="break-all text-[0.9375rem]">{w.url}</p>
                  {w.lastDelivery && (
                    <p
                      className={`mt-1 text-[0.8125rem] ${w.lastDelivery.ok ? 'text-ink-muted' : 'text-danger'}`}
                    >
                      {w.lastDelivery.ok ? 'Last delivery succeeded' : 'Last delivery failed'}
                      {w.lastDelivery.at ? ` · ${w.lastDelivery.at}` : ''}
                      {w.lastDelivery.status != null ? ` · HTTP ${w.lastDelivery.status}` : ''}
                      {w.lastDelivery.error ? ` · ${w.lastDelivery.error}` : ''}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  className="link text-[0.875rem]"
                  disabled={webhookBusy}
                  onClick={() => void removeWebhook(w.id)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
