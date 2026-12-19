import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import type { VerifierBond } from '@/lib/stellar/balance';

import { VerifierBondPanel } from './VerifierBondPanel';

const NOW_SECONDS = Math.floor(Date.now() / 1000);
const REQUIREMENT = '100000000';
const WITHDRAW_DELAY = 7 * 24 * 60 * 60;
const ADDRESS = 'GVERIFIER1234567890ABCDEF1234567890ABCDEF1234567890A';

const activeBond: VerifierBond = {
  verifier: ADDRESS,
  amount: 100_000_000n,
  remaining: 100_000_000n,
  status: 'Active',
  deregisteredAt: 0,
};

const meta: Meta<typeof VerifierBondPanel> = {
  title: 'Forms/VerifierBondPanel',
  component: VerifierBondPanel,
  tags: ['autodocs'],
  args: {
    initialRequirement: REQUIREMENT,
    initialWithdrawDelay: WITHDRAW_DELAY,
  },
  parameters: {
    wallet: { address: ADDRESS },
    verifierBond: {
      requirement: REQUIREMENT,
      withdrawDelay: WITHDRAW_DELAY,
      bond: null,
    },
  },
};

export default meta;
type Story = StoryObj<typeof VerifierBondPanel>;

/** A connected wallet with no bond yet can register by posting the required bond. */
export const NoBond: Story = {};

/** An active bond can be deregistered before it is withdrawn. */
export const Bonded: Story = {
  parameters: {
    verifierBond: {
      requirement: REQUIREMENT,
      withdrawDelay: WITHDRAW_DELAY,
      bond: activeBond,
    },
  },
};

/** A deregistered bond is in its waiting period before the wallet can withdraw it. */
export const DeregisteredWaiting: Story = {
  parameters: {
    verifierBond: {
      requirement: REQUIREMENT,
      withdrawDelay: WITHDRAW_DELAY,
      bond: {
        ...activeBond,
        status: 'PendingWithdrawal',
        deregisteredAt: NOW_SECONDS - 60 * 60,
      },
    },
  },
};

/** A deregistered bond whose waiting period has passed can be withdrawn now. */
export const Withdrawable: Story = {
  parameters: {
    verifierBond: {
      requirement: REQUIREMENT,
      withdrawDelay: WITHDRAW_DELAY,
      bond: {
        ...activeBond,
        status: 'PendingWithdrawal',
        deregisteredAt: NOW_SECONDS - WITHDRAW_DELAY - 60,
      },
    },
  },
};
