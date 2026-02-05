import { loginPage } from "../pages/loginPage"
import { VALID_PASSWORD, VALID_USER } from "../support/constants"

describe('Validação da página inicial', () => {
    beforeEach(() => {
        cy.start()

        loginPage.login(VALID_USER, VALID_PASSWORD)
        loginPage.submitLogin()
    })

    context('Menu', () => {
        it('Deve retornar para a página inicual ao clicar na opção "All Items"', () => {
            cy.get('[data-test="item-4-img-link"]')
                .click()

            cy.get('[data-test="open-menu"]')
                .should('be.visible')
                .parent()
                .click()

            cy.get('[data-test="inventory-sidebar-link"]')
                .should('be.visible')
                .and('have.text', 'All Items')
                .click()

            cy.get('[data-test="title"]')
                .should('be.visible')
                .and('have.text', 'Products')
        })

        it('Deve validar e acessar em nova aba a página da opção "About"', () => {
            cy.get('[data-test="open-menu"]')
                .should('be.visible')
                .parent()
                .click()

            cy.get('[data-test="about-sidebar-link"]')
                .should('have.attr', 'href', 'https://saucelabs.com/')
                .and('have.text', 'About')
                .invoke('attr', 'target', '_blank')
                .click()
        })

        it('Deve deslogar o usuário ao selecionar a opção "Logout"', () => {
            cy.get('[data-test="open-menu"]')
                .should('be.visible')
                .parent()
                .click()

            cy.get('[data-test="logout-sidebar-link"]')
                .should('have.attr', 'href', '#')
                .click()

            cy.get('[data-test="login-credentials-container"]')
                .should('be.visible')
        })

        it('Deve limpar o carrinho ao clicar na opção "Reset App State"', () => {

            cy.get('[data-test="inventory-item"]')
                .contains('[data-test="inventory-item-name"]', 'Sauce Labs Backpack')
                .parents('[data-test="inventory-item"]')
                .within(() => {
                    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
                        .should('have.text', 'Add to cart')
                        .click()

                    cy.get('[data-test="remove-sauce-labs-backpack"]')
                        .should('have.text', 'Remove')
                })


            cy.get('[data-test="shopping-cart-badge"]')
                .should('exist')
                .and('be.visible')

            cy.get('[data-test="open-menu"]')
                .should('be.visible')
                .parent()
                .click()


            cy.get('[data-test="reset-sidebar-link"]')
                .should('have.attr', 'href', '#')
                .click()

            cy.get('[data-test="shopping-cart-badge"]')
                .should('not.exist')

            cy.reload()

            cy.get('[data-test="inventory-item"]')
                .contains('[data-test="inventory-item-name"]', 'Sauce Labs Backpack')
                .parents('[data-test="inventory-item"]')
                .within(() => {
                    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
                        .should('have.text', 'Add to cart')

                    cy.get('[data-test="remove-sauce-labs-backpack"]')
                        .should('not.exist')
                })

        })
    })

    context('Filtro', () => {
        it('Deve ordenar os produtos em ordem crescente por texto "Name (A to Z)"', () => {
            cy.get('[data-test="product-sort-container"]').select('Name (A to Z)')

            const list = [
                'Sauce Labs Backpack',
                'Sauce Labs Bike Light',
                'Sauce Labs Bolt T-Shirt',
                'Sauce Labs Fleece Jacket',
                'Sauce Labs Onesie',
                'Test.allTheThings() T-Shirt (Red)',
            ]

            cy.get('[data-test="inventory-list"]')
                .find('[data-test=inventory-item-name]')
                .each(($el, index) => {
                    cy.wrap($el)
                        .and('have.text', list[index])
                })
        })

        it('Deve ordenar os produtos em ordem decrescente por texto "Name (Z to A)"', () => {
            cy.get('[data-test="product-sort-container"]').select('Name (Z to A)')

            const list = [
                'Test.allTheThings() T-Shirt (Red)',
                'Sauce Labs Onesie',
                'Sauce Labs Fleece Jacket',
                'Sauce Labs Bolt T-Shirt',
                'Sauce Labs Bike Light',
                'Sauce Labs Backpack',
            ]

            cy.get('[data-test="inventory-list"]')
                .find('[data-test=inventory-item-name]')
                .each(($el, index) => {
                    cy.wrap($el)
                        .and('have.text', list[index])
                })

            // cy.get('[data-test="inventory-list"]')
            //     .then(($els) => {
            //         return Cypress._.map($els, 'innerText')
            //     })
            //     .then((products) => {
            //         const sortedProducts = [...products].sort((b, a) => {
            //             a.localeCompare(b, undefined, { sensitivity: 'base' })
            //         })
            //         expect(products).to.deep.eq(sortedProducts)
            //     })
        })

        it('Deve ordenar os produtos em ordem crescente por preço "Price (low to high)"', () => {
            cy.get('[data-test="product-sort-container"]').select('Price (low to high)')

            const list = [
                '$7.99',
                '$9.99',
                '$15.99',
                '$15.99',
                '$29.99',
                '$49.99',
            ]

            cy.get('[data-test="inventory-list"]')
                .find('[data-test="inventory-item-price"]')
                .each(($el, index) => {
                    cy.wrap($el)
                        .and('have.text', list[index])
                })
        })

        it('Deve ordenar os produtos em ordem decrescente por preço "Price (high to low)"', () => {
            cy.get('[data-test="product-sort-container"]').select('Price (high to low)')

            const list = [
                '$49.99',
                '$29.99',
                '$15.99',
                '$15.99',
                '$9.99',
                '$7.99',
            ]

            cy.get('[data-test="inventory-list"]')
                .find('[data-test="inventory-item-price"]')
                .each(($el, index) => {
                    cy.wrap($el)
                        .and('have.text', list[index])
                })
        })
    })

})