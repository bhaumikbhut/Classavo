// Import commands.js using ES2015 syntax:
import './commands'

// Import cypress-grep for test filtering
import '@cypress/grep'

// Import cypress-real-events for keyboard navigation
import 'cypress-real-events/support'

// Global configuration
Cypress.on('uncaught:exception', (err, runnable) => {
  // Prevent Cypress from failing on uncaught exceptions in development
  // In production, we'd want to catch and handle these properly
  if (Cypress.env('environment') === 'development') {
    return false
  }
  return true
})

// Global hooks
beforeEach(() => {
  // Clear cookies and local storage before each test
  cy.clearCookies()
  cy.clearLocalStorage()
  
  // Set up API intercepts for consistent testing
  cy.setupApiIntercepts()
}) 