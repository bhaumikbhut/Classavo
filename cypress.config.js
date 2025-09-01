const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: null, // No baseUrl for demo purposes
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    responseTimeout: 10000,
    video: false, // Disable video for faster demo
    screenshotOnRunFailure: true,
    supportFile: 'cypress/support/e2e.js',
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    setupNodeEvents(on, config) {
      // implement node event listeners here
      require('@cypress/grep/src/plugin')(config);
      return config;
    },
  },
  env: {
    // Environment variables for different test environments
    staging: {
      baseUrl: 'https://staging.classavo.com',
      apiUrl: 'https://api-staging.classavo.com'
    },
    production: {
      baseUrl: 'https://classavo.com',
      apiUrl: 'https://api.classavo.com'
    },
    development: {
      baseUrl: 'http://localhost:3000',
      apiUrl: 'http://localhost:8000'
    }
  }
}) 