import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import type { Campaign } from '@/lib/api';

import { VerifierQueue } from './VerifierQueue';

const ADDRESS = 'GVERIFIER1234567890ABCDEF1234567890ABCDEF1234567890A';

function campaign(overrides: Partial<Campaign> & { id: string }): Campaign {
  return {
    kind: 'emergency',
    status: 'active',
    creator: 'GCREATOR1234567890ABCDEF1234567890ABCDEF1234567890A',
    beneficiary: 'GBENEFICIARY1234567890ABCDEF1234567890ABCDEF12345678',
    verifier: ADDRESS,
    goal: '1000000000',
    raised: '600000000',
    released: '0',
    milestones: ['300000000', '300000000', '400000000'],
    milestonesReleased: 0,
    deadline: '2027-03-31T23:59:59Z',
    metadataUri: 'https://api.aidline.org/metadata/1',
    createdAt: '2026-09-01T10:00:00Z',
    donorCount: 28,
    metadata: {
      title: 'Hurricane Flood Relief Supplies',
      summary: 'Emergency food, clean water, and medical kits for affected families.',
      location: 'Les Cayes, Haiti',
      organizer: 'Haiti Diaspora Coalition',
      category: 'Emergency Relief',
      imageUrl: null,
    },
    ...overrides,
  };
}

const waitingCampaigns: Campaign[] = [
  campaign({
    id: '1',
    deadline: '2027-01-15T23:59:59Z',
    metadata: {
      title: 'Clean Water for Coastal Villages',
      summary: 'Water tanks and filters for villages after the storm.',
      location: 'Les Cayes, Haiti',
      organizer: 'Haiti Diaspora Coalition',
      category: 'Emergency Relief',
      imageUrl: null,
    },
  }),
  campaign({
    id: '2',
    kind: 'climate',
    goal: '1500000000',
    raised: '800000000',
    released: '400000000',
    milestones: ['400000000', '400000000', '700000000'],
    milestonesReleased: 1,
    deadline: '2027-02-28T23:59:59Z',
    metadata: {
      title: 'Coastal Mangrove Reforestation',
      summary: 'Restoring coastal mangroves to buffer storm surges.',
      location: 'Saint-Louis du Sud, Haiti',
      organizer: 'EcoRelief Alliance',
      category: 'Climate Resilience',
      imageUrl: null,
    },
  }),
  campaign({
    id: '3',
    raised: '100000000',
    deadline: '2027-03-31T23:59:59Z',
    metadata: {
      title: 'School Roof Repair',
      summary: 'Rebuilding a school roof before the rainy season.',
      location: 'Jérémie, Haiti',
      organizer: 'Local Parents Committee',
      category: 'Emergency Relief',
      imageUrl: null,
    },
  }),
];

const meta: Meta<typeof VerifierQueue> = {
  title: 'Verifier/VerifierQueue',
  component: VerifierQueue,
  tags: ['autodocs'],
  parameters: {
    wallet: { address: ADDRESS },
    verifierQueue: { campaigns: [] },
  },
};

export default meta;
type Story = StoryObj<typeof VerifierQueue>;

/** A connected wallet that verifies no active campaign sees the empty state. */
export const Empty: Story = {};

/** Active campaigns naming this wallet as verifier show the next milestone to review. */
export const SeveralCampaignsWaiting: Story = {
  parameters: {
    verifierQueue: {
      campaigns: waitingCampaigns,
    },
  },
};

/** The API failure state offers a retry instead of an empty queue. */
export const LoadFailure: Story = {
  parameters: {
    verifierQueue: { error: true },
  },
};
