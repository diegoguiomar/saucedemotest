import { loginPage } from "../pages/loginPage"
import { VALID_PASSWORD, VALID_USER } from "../support/constants"
import { homePage } from "../pages/homePage"


describe('Cart', () => {
    beforeEach(() => {
        cy.start()
        loginPage.login(VALID_USER, VALID_PASSWORD)
        loginPage.submitLogin()
    })

    it('Remover produto do carrinho', () => {
        cy.log('todo')
        homePage.addProductToCart('Sauce Labs Backpack')
        homePage.addProductToCart('Sauce Labs Bike Light')

        cy.goToCart()

        cy.get('[data-test="shopping-cart-badge"]').should('have.text', 2)

        cy.get('[data-test="cart-list"]')
            .find('[data-test="inventory-item"]')
            .should('have.length', 2)

        cy.get('[data-test="remove-sauce-labs-backpack"]').click()
        cy.get('[data-test="shopping-cart-badge"]').should('have.text', 1)

        cy.get('[data-test="cart-list"]')
            .find('[data-test="inventory-item"]')
            .should('have.length', 1)


        cy.get('[data-test="remove-sauce-labs-bike-light"]').click()
        cy.get('[data-test="shopping-cart-badge"]').should('not.exist')

        cy.get('[data-test="cart-list"]')
            .find('[data-test="inventory-item"]')
            .should('not.exist')
    })

    it('Não deve ser possível fazer checkout com informações vazias', () => {
        cy.log('todo')
        homePage.addProductToCart('Sauce Labs Backpack')
        homePage.addProductToCart('Sauce Labs Bike Light')

        cy.goToCart()

        cy.get('[data-test="checkout"]').click()
        cy.get('[data-test="continue"]').click()

        cy.get('[data-test="error"]')
            .should('exist')
            .and('have.text', 'Error: First Name is required')

        cy.get('[data-test="firstName"]')
            .type('Diego')

        cy.get('[data-test="continue"]').click()

        cy.get('[data-test="error"]')
            .should('exist')
            .and('have.text', 'Error: Last Name is required')

        cy.get('[data-test="lastName"]')
            .type('Guiomar')

        cy.get('[data-test="continue"]').click()

        cy.get('[data-test="error"]')
            .should('exist')
            .and('have.text', 'Error: Postal Code is required')
    })

    it('Deve finalizar a compra', () => {
        cy.log('todo')
        homePage.addProductToCart('Sauce Labs Backpack')
        homePage.addProductToCart('Sauce Labs Bike Light')

        cy.goToCart()

        cy.get('[data-test="checkout"]').click()

        cy.get('[data-test="firstName"]').type('Diego')
        cy.get('[data-test="lastName"]').type('Guiomar')
        cy.get('[data-test="postalCode"]').type('12345')

        cy.get('[data-test="continue"]').click()

        cy.get('[data-test="shopping-cart-badge"]').should('have.text', 2)

        cy.get('[data-test="cart-list"]')
            .find('[data-test="inventory-item"]')
            .should('have.length', 2)


        const extractNumber = (valor) =>
            Number(valor.replace(/[^0-9.]/g, ''))

        let sumItems = 0
        let tax = 0

        cy.get('[data-test="inventory-item-price"]').each(($el) => {
            sumItems += extractNumber($el.text())
        })

        cy.get('[data-test="tax-label"]').invoke('text').then(taxPrice => {
            tax = extractNumber(taxPrice)
        })

        cy.get('[data-test="total-label"]').invoke('text').then(totalPrice => {
            const total = extractNumber(totalPrice)
            expect(total).to.eq(sumItems + tax)
        })

        cy.get('[data-test="finish"]').click()

        cy.get('[data-test="secondary-header"]')
            .find('[data-test="title"]')
            .should('exist')
            .and('have.text', 'Checkout: Complete!')

        cy.get('[data-test="checkout-complete-container"]')
            .should('exist').within(() => {
                cy.get('[data-test="complete-header"]')
                    .should('have.text', 'Thank you for your order!')

                cy.get('[data-test="complete-text"]')
                    .should('have.text', 'Your order has been dispatched, and will arrive just as fast as the pony can get there!')

            })

        cy.get('[data-test="back-to-products"]').click()
    })
})