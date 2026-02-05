export const loginPage = {
    usernameInput: () => cy.get('[data-test="username"]'),
    passwordinput: () => cy.get('[data-test="password"]'),

    login(email, password) {
        this.usernameInput().type(email)
        this.passwordinput().type(password)
    },

    submitLogin() {
        cy.get('[data-test="login-button"]')
            .click()
    }
}