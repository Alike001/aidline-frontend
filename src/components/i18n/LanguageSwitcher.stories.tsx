import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { LanguageSwitcher } from './LanguageSwitcher';

const meta: Meta<typeof LanguageSwitcher> = {
  title: 'I18n/LanguageSwitcher',
  component: LanguageSwitcher,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof LanguageSwitcher>;

/** English selected in the light theme. */
export const EnglishLight: Story = {
  parameters: { locale: 'en' },
  globals: { theme: 'light' },
};

/** English selected in the dark theme. */
export const EnglishDark: Story = {
  parameters: { locale: 'en' },
  globals: { theme: 'dark' },
};

/** French selected in the light theme. */
export const FrenchLight: Story = {
  parameters: { locale: 'fr' },
  globals: { theme: 'light' },
};

/** French selected in the dark theme. */
export const FrenchDark: Story = {
  parameters: { locale: 'fr' },
  globals: { theme: 'dark' },
};

/** Spanish selected in the light theme. */
export const SpanishLight: Story = {
  parameters: { locale: 'es' },
  globals: { theme: 'light' },
};

/** Spanish selected in the dark theme. */
export const SpanishDark: Story = {
  parameters: { locale: 'es' },
  globals: { theme: 'dark' },
};
