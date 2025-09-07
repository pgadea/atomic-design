/** @type { import('@storybook/angular').StorybookConfig } */
const config = {
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: ['@storybook/addon-links', '@storybook/addon-docs'],
  framework: {
    name: '@storybook/angular',
    options: {},
  },
  typescript: {
    check: false,
  },
  staticDirs: ['../public'],
};

export default config;
