import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { SiteFooter } from './SiteFooter';
import { siteStoryDecorator } from './storybookDecorators';

const meta: Meta<typeof SiteFooter> = {
  title: 'Layout/SiteFooter',
  component: SiteFooter,
  tags: ['autodocs'],
  decorators: [siteStoryDecorator],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof SiteFooter>;

export const Default: Story = {};

export const Mobile: Story = {
  parameters: {
    mobileFrame: true,
  },
};
