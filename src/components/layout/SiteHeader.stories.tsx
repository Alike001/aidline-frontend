import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { SiteHeader } from './SiteHeader';
import { siteStoryDecorator } from './storybookDecorators';

const nextjsNavigation = (pathname: string) => ({
  appDirectory: true,
  router: {},
  navigation: { pathname, query: {} },
});

const meta: Meta<typeof SiteHeader> = {
  title: 'Layout/SiteHeader',
  component: SiteHeader,
  tags: ['autodocs'],
  decorators: [siteStoryDecorator],
  parameters: {
    layout: 'fullscreen',
    nextjs: nextjsNavigation('/'),
  },
};

export default meta;
type Story = StoryObj<typeof SiteHeader>;

export const Desktop: Story = {};

export const Mobile: Story = {
  parameters: {
    mobileFrame: true,
  },
};

export const CurrentPageMarked: Story = {
  parameters: {
    nextjs: nextjsNavigation('/campaigns'),
  },
};

export const TestnetBadge: Story = {
  parameters: {
    docs: {
      description: {
        story: 'The network badge next to the wordmark shows the configured network.',
      },
    },
  },
};

export const ConnectedWallet: Story = {
  parameters: {
    connectedWallet: true,
    nextjs: nextjsNavigation('/verify'),
  },
};
