import type { Preview } from '@storybook/nextjs-vite';
import { useEffect, type ReactNode } from 'react';

import '../src/app/globals.css';

function ThemeFrame({ theme, children }: { theme: 'light' | 'dark'; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    return () => {
      delete document.documentElement.dataset.theme;
    };
  }, [theme]);

  return (
    <div
      data-theme={theme}
      className={
        theme === 'dark' ? 'bg-[#14130F] text-[#F1EBDD] p-6' : 'bg-[#F6F1E7] text-[#1B1A17] p-6'
      }
    >
      {children}
    </div>
  );
}

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#F6F1E7' },
        { name: 'dark', value: '#14130F' },
      ],
    },
  },
  globalTypes: {
    theme: {
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light Theme' },
          { value: 'dark', title: 'Dark Theme' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme === 'dark' ? 'dark' : 'light';
      return (
        <ThemeFrame theme={theme}>
          <Story />
        </ThemeFrame>
      );
    },
  ],
};

export default preview;
