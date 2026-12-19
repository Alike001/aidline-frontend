import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { ThemeToggle } from './ThemeToggle';

const meta: Meta<typeof ThemeToggle> = {
  title: 'Layout/ThemeToggle',
  component: ThemeToggle,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ThemeToggle>;

/** Light theme in English. */
export const EnglishLight: Story = {
  parameters: { locale: 'en' },
  globals: { theme: 'light' },
};

/** Dark theme in English. */
export const EnglishDark: Story = {
  parameters: { locale: 'en' },
  globals: { theme: 'dark' },
};

/** Light theme in French. */
export const FrenchLight: Story = {
  parameters: { locale: 'fr' },
  globals: { theme: 'light' },
};

/** Dark theme in French. */
export const FrenchDark: Story = {
  parameters: { locale: 'fr' },
  globals: { theme: 'dark' },
};

/** Light theme in Spanish. */
export const SpanishLight: Story = {
  parameters: { locale: 'es' },
  globals: { theme: 'light' },
};

/** Dark theme in Spanish. */
export const SpanishDark: Story = {
  parameters: { locale: 'es' },
  globals: { theme: 'dark' },
};
