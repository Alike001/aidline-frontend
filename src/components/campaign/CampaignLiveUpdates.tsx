'use client';

import { useRouter } from 'next/navigation';
import { useCallback } from 'react';

import { useActivityStream } from '@/lib/useActivityStream';

export function CampaignLiveUpdates({ campaignId }: { campaignId: string }) {
  const router = useRouter();
  const refresh = useCallback(() => router.refresh(), [router]);

  useActivityStream(refresh, campaignId);

  return null;
}
