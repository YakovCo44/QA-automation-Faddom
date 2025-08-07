// ====================
// UI Automation Version
// ====================
describe('Faddom Data Import Screen - UI Automation', () => {
  it('should login and display the Data Import table (UI method)', () => {
    cy.visit('https://demo.faddom.com/faddom/')
    cy.wait(2000)
    cy.get('input[name="j_username"]').type('qa_test', { delay: 100 })
    cy.get('input[name="j_password"]').type('R03C?Q%lPU8-(J"0t/ZZ', { delay: 100 })
    cy.wait(1000)
    cy.get('#activation_activate_button').click()
    cy.get('.splash', { timeout: 15000 }).should('not.exist')
    cy.get('img[src*="assets/images/angular/settings.svg"]', {timeout: 10000}).should('be.visible').click()
    cy.contains('Data Import').click()
    cy.get('table').should('exist')
    cy.get('tbody tr').should('have.length.greaterThan', 0)
  })
})

// ======================
// API Automation Version
// ======================
describe('Faddom Data Import Screen - API Login', () => {
  it('logs in via API and checks the Data Import screen', () => {
    cy.request({
      method: 'POST',
      url: 'https://demo.faddom.com/faddom/j_security_check',
      form: true,
      body: {
        j_username: 'qa_test',
        j_password: 'R03C?Q%lPU8-(J"0t/ZZ',
        remember: 'checked',
        localUser: 'on',
        j_security_check: 'false'
      }
    }).then((resp) => {
      console.log('=== API LOGIN RESPONSE HEADERS ===')
      console.log(resp.headers)
      console.log('=== set-cookie header(s) ===')
      console.log(resp.headers['set-cookie'])
      cy.pause() // Pause here to inspect console output

      cy.visit('https://demo.faddom.com/faddom/')
      cy.get('.splash', { timeout: 15000 }).should('not.exist')
      cy.get('img[src*="assets/images/angular/settings.svg"]', {timeout: 10000}).should('be.visible').click()
      cy.contains('Data Import').click()
      cy.get('table').should('exist')
      cy.get('tbody tr').should('have.length.greaterThan', 0)
    })
  })
})

// ===========================================
// Manual Login Attempt in Cypress Test Browser
// ===========================================
describe('Manual Login Attempt in Cypress Browser', () => {
  it('pauses for manual login', () => {
    cy.visit('https://demo.faddom.com/faddom/')
    cy.pause() // At this point, I entered the credentials by hand in the Cypress browser
    // After manually entering credentials and clicking Login, the server still blocks the session (timeout or permission error)
    // This demonstrates that even human interaction in the Cypress-launched browser is blocked by the server
  })
})

