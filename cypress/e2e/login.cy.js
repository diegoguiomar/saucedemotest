import { VALID_USER, VALID_PASSWORD, BLOCKED_USER, WRONG_PASSWORD } from '../support/constants'
import { loginPage } from '../pages/loginPage'
import { homePage } from '../pages/homePage'

describe('Login', () => {
  it.only('Deve logar com sucesso', () => {
    cy.start()

    loginPage.login(VALID_USER, VALID_PASSWORD)
    loginPage.submitLogin()

    homePage.verifyPrimaryHeader()
    homePage.verifySecondaryHeader()
    homePage.verifyInventory()
    homePage.verifyFooter()

    cy.getCookie('session-username').should('exist')

    cy.window().then((win) => {
      const token = win.localStorage.getItem('backtrace-guid')
      expect(token).to.match(/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i)
    })
  })

  it('Não deve ser possível logar com usuário ou senha incorretos', () => {
    cy.start()
    loginPage.login(VALID_USER, WRONG_PASSWORD)
    loginPage.submitLogin()

    cy.get('[data-test="error"]')
      .should('exist')
      .and('have.text', 'Epic sadface: Username and password do not match any user in this service')

    cy.get('[data-test="error-button"]')
      .should('exist')
      .find('svg')
      .should('be.visible')

    cy.get('[data-test="username"]')
      .parent()
      .find('svg')
      .should('be.visible')

    cy.get('[data-test="password"]')
      .parent()
      .find('svg')
      .should('be.visible')
  })

  it('Não deve ser possível fazer login com usuário bloqueado', () => {
    cy.start()

    loginPage.login(BLOCKED_USER, VALID_PASSWORD)
    loginPage.submitLogin()

    cy.get('[data-test="error"]')
      .should('exist')
      .and('have.text', 'Epic sadface: Sorry, this user has been locked out.')

    cy.get('[data-test="error-button"]')
      .should('exist')
      .find('svg')
      .should('be.visible')

    cy.get('[data-test="username"]')
      .parent()
      .find('svg')
      .should('be.visible')

    cy.get('[data-test="password"]')
      .parent()
      .find('svg')
      .should('be.visible')
  })

})