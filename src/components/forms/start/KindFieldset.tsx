'use client';

import { KIND } from '@/components/campaign/kind';
import type { CampaignKind } from '@/lib/api';

export function KindFieldset({
  kind,
  onKindChange,
}: {
  kind: CampaignKind;
  onKindChange: (kind: CampaignKind) => void;
}) {
  return (
    <fieldset>
      <legend className="kicker mb-4">1. What kind of campaign</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {(['emergency', 'climate'] as const).map((k) => (
          <label
            key={k}
            className={`cursor-pointer border p-4 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ink has-[:focus-visible]:outline-offset-2 ${kind === k ? `${KIND[k].border} ${KIND[k].wash}` : 'border-rule'}`}
          >
            <input
              type="radio"
              name="kind"
              value={k}
              checked={kind === k}
              onChange={() => onKindChange(k)}
              className="sr-only"
            />
            <span className={`font-medium ${KIND[k].text}`}>{KIND[k].label}</span>
            <span className="mt-1 block text-[0.875rem]">
              {k === 'emergency'
                ? 'Floods, earthquakes, fires. Short deadlines, fast first milestones.'
                : 'Reforestation, clean water, renewable energy. Longer, staged work.'}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
