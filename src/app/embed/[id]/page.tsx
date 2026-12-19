import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Embed campaign',
  robots: { index: false, follow: false },
};

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EmbedShortLinkPage({ params }: Props) {
  const { id } = await params;
  redirect(`/embed/campaigns/${id}`);
}
