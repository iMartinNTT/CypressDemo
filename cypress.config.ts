import { defineConfig } from 'cypress';

export default defineConfig({
  projectId: 'gi9rwb',
  e2e: {
    baseUrl: 'https://parabank.parasoft.com/parabank',
    browser: 'edge',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
