import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useEffect } from 'react';

import { TxStatus } from './TxStatus';

/**
 * TxStatus is presentational: it reads no wallet, API or contract data. This decorator blocks
 * browser fetch for the duration of the story, so a real network call cannot happen even if the
 * component changes later.
 */
function MockedEnvironment({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const originalFetch = globalThis.fetch;
    globalThis.fetch = async () => {
      throw new Error('Network calls are disabled in this story.');
    };
    return () => {
      globalThis.fetch = originalFetch;
    };
  }, []);

  return <>{children}</>;
}

const meta: Meta<typeof TxStatus> = {
  title: 'UI/TxStatus',
  component: TxStatus,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <MockedEnvironment>
        <Story />
      </MockedEnvironment>
    ),
  ],
  args: {
    success: 'Thank you. Your donation is now in escrow for this campaign.',
  },
};

export default meta;
type Story = StoryObj<typeof TxStatus>;

const hash = 'a1b2c3d4e5f678901234567890abcdef1234567890abcdef1234567890abcdef';

export const Preparing: Story = {
  args: { state: { phase: 'preparing' } },
};

export const PreparedWithFee: Story = {
  args: { state: { phase: 'prepared', fee: '0.01' } },
};

export const Signing: Story = {
  args: { state: { phase: 'signing', fee: '0.01' } },
};

export const Submitting: Story = {
  args: { state: { phase: 'submitting', fee: '0.01' } },
};

export const Confirming: Story = {
  args: { state: { phase: 'confirming', fee: '0.01' } },
};

export const Syncing: Story = {
  args: { state: { phase: 'syncing', fee: '0.01' } },
};

export const Done: Story = {
  args: { state: { phase: 'done', hash } },
};

export const ErrorAtSign: Story = {
  args: {
    state: {
      phase: 'error',
      message: 'Signing was declined in your wallet.',
      failedAt: 'sign',
    },
  },
};
