Cypress.Commands.add('start', () => {
    cy.visit('/')
})

Cypress.Commands.add('goToCart', () => {
    cy.get('[data-test="primary-header"]')
        .find('[data-test="shopping-cart-link"]')
        .click()
})