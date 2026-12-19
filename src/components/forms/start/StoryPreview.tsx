'use client';

import { CampaignCover } from '@/components/campaign/CampaignCover';
import { KIND } from '@/components/campaign/kind';
import type { CampaignKind } from '@/lib/api';
import { splitParagraphs } from '@/lib/format';

export function StoryPreview({
  kind,
  title,
  summary,
  description,
  location,
  organizer,
  imageUrl,
}: {
  kind: CampaignKind;
  title: string;
  summary: string;
  description: string;
  location: string;
  organizer: string;
  imageUrl: string;
}) {
  return (
    <div className="rounded border border-rule p-6 space-y-6">
      <div>
        <p className="text-[0.75rem] font-medium uppercase tracking-[0.08em]">
          <span className={KIND[kind].text}>{KIND[kind].label}</span>
          <span className="text-rule"> / </span>
          <span className="text-ink-muted">{location.trim() || 'Unknown location'}</span>
        </p>
        <h1 className="mt-4 text-[2.5rem] sm:text-[3.25rem]">{title.trim() || 'Campaign title'}</h1>
        {summary.trim() && (
          <p className="mt-5 max-w-[40rem] text-[1.1875rem] text-ink-soft">{summary.trim()}</p>
        )}
        {organizer.trim() && (
          <p className="mt-4 text-[0.9375rem] text-ink-muted">
            Raised by <span className="text-ink">{organizer.trim()}</span>
          </p>
        )}
      </div>

      <CampaignCover
        campaign={{
          kind,
          metadata: {
            title: title.trim(),
            summary: summary.trim(),
            location: location.trim(),
            organizer: organizer.trim() || null,
            category: null,
            imageUrl: imageUrl.trim() || null,
            description: description.trim(),
          },
        }}
        className="aspect-video w-full"
      />

      {description.trim() ? (
        <section className="mt-12">
          <p className="kicker">The situation</p>
          <div className="mt-4 max-w-[68ch] space-y-4 text-[1.0625rem]">
            {splitParagraphs(description).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
