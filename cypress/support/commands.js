// Custom commands for Classavo student flow testing

/**
 * Custom command to set up API intercepts for consistent testing
 */
Cypress.Commands.add('setupApiIntercepts', () => {
  // Mock successful login response
  cy.intercept('POST', '**/api/auth/login/', {
    statusCode: 200,
    body: {
      token: 'mock-jwt-token-12345',
      user: {
        id: 1,
        email: 'student@test.com',
        first_name: 'Test',
        last_name: 'Student',
        is_email_verified: true
      }
    }
  }).as('loginSuccess')

  // Mock email verification check
  cy.intercept('GET', '**/api/auth/verify-email-status/', {
    statusCode: 200,
    body: { is_verified: true }
  }).as('emailVerified')

  // Mock successful course join
  cy.intercept('POST', '**/api/courses/join/', {
    statusCode: 200,
    body: {
      course: {
        id: 'MATH101',
        title: 'Introduction to Mathematics',
        description: 'Basic mathematics course for beginners',
        instructor: 'Dr. Smith'
      },
      enrollment: {
        id: 1,
        enrolled_at: '2024-01-15T10:00:00Z',
        status: 'active'
      }
    }
  }).as('courseJoinSuccess')
})

/**
 * Custom command to log test validation results
 */
Cypress.Commands.add('logTestResult', (message, status = 'success') => {
  const emoji = status === 'success' ? '✅' : status === 'error' ? '❌' : '🎯'
  cy.log(`${emoji} ${message}`)
})

/**
 * Custom command to validate test data structure
 */
Cypress.Commands.add('validateTestData', (data) => {
  expect(data).to.exist
  expect(data.users).to.exist
  expect(data.courses).to.exist
  expect(data.apiResponses).to.exist
  cy.logTestResult('Test data structure validated')
}) 