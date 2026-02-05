export const homePage = {

    header: () => cy.get('[data-test=primary-header]'),
    title: () => cy.get('[data-test="title"]'),
    menu: () => cy.get('[data-test="open-menu"]'),
    filter: () => cy.get('[data-test="product-sort-container"]'),
    cart: () => cy.get('[data-test="shopping-cart-link"]'),
    inventoryList: () => cy.get('[data-test="inventory-list"]'),

    verifyPrimaryHeader() {
        this.header()
            .find('.app_logo')
            .should('be.visible')
            .and('have.text', 'Swag Labs')

        this.menu()
            .should('be.visible')
            .parent()
            .should('have.text', 'Open Menu')

        this.cart()
            .should('be.visible')
    },

    verifySecondaryHeader() {
        this.title()
            .should('be.visible')
            .and('have.text', 'Products')

        this.filter()
            .should('be.visible')

    },

    verifyInventory() {

        const list = [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light',
            'Sauce Labs Bolt T-Shirt',
            'Sauce Labs Fleece Jacket',
            'Sauce Labs Onesie',
            'Test.allTheThings() T-Shirt (Red)',
        ]

        this.inventoryList()
            .find('[data-test=inventory-item-name]')
            .each(($el, index) => {
                cy.wrap($el)
                    .should('be.visible')
                    .and('have.text', list[index])
            })
    },

    addProductToCart(productName) {
        this.inventoryList()
            .contains('[data-test="inventory-item-name"]', productName)
            .parents('[data-test="inventory-item"]')
            .within(() => {
                cy.get(`[data-test="add-to-cart-${productName.toLowerCase().replace(/ /g, '-')}"]`)
                .click()
            })
    },
    
    verifyFooter() {

    }
}