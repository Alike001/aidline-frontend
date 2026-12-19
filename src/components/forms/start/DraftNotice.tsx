'use client';

import type { CampaignDraft } from '@/lib/campaignDraft';

import type { DraftStatus } from './useCampaignDraft';

export function DraftNotice({
  draftToRestore,
  draftStatus,
  onRestore,
  onDiscard,
}: {
  draftToRestore: CampaignDraft | null;
  draftStatus: DraftStatus;
  onRestore: () => void;
  onDiscard: () => void;
}) {
  return (
    <>
      {draftToRestore && (
        <div role="status" className="border-l-2 border-ink bg-paper-raised py-3 pl-4 pr-3">
          <p className="font-medium">A saved campaign draft is available.</p>
          <p className="mt-1 text-[0.9375rem] text-ink-muted">
            Restore where you left off, or discard the saved draft.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className="btn btn-secondary text-xs" onClick={onRestore}>
              Restore draft
            </button>
            <button type="button" className="link text-sm" onClick={onDiscard}>
              Discard
            </button>
          </div>
        </div>
      )}

      {draftStatus === 'saved' && (
        <p role="status" className="text-xs text-ink-muted">
          Draft saved on this device.
        </p>
      )}
      {draftStatus === 'restored' && (
        <p role="status" className="text-xs text-ink-muted">
          Draft restored.
        </p>
      )}
      {draftStatus === 'unavailable' && (
        <p role="status" className="text-xs text-ink-muted">
          This browser blocked draft storage. You can keep editing, but the draft may not survive a
          reload.
        </p>
      )}
    </>
  );
}
