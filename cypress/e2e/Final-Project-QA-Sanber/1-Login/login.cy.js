import SubmitPage from '../../../support/pageObjects/SubmitPage';
import DashboardPage from '../../../support/pageObjects/DashboardPage';

describe('OrangeHRM - Login & Logout Feature', () => {
  const submitPage = new SubmitPage();
  const dashboardPage = new DashboardPage();

  beforeEach(function () {
    cy.fixture('userData').then((data) => {
      this.data = data;
      submitPage.visit(this.data.url);
    });
  });

  it('TC-L01: Successful login with valid credentials', function () {
    cy.intercept('POST', '**/auth/validate').as('loginRequest');
    submitPage.login(this.data.validUser.username, this.data.validUser.password);
    cy.wait('@loginRequest').its('response.statusCode').should('eq', 302);
    dashboardPage.getDashboardHeader().should('be.visible');
  });

  it('TC-L02: Failed login with invalid credentials', function () {
    cy.intercept('POST', '**/auth/validate').as('loginRequest');
    submitPage.login(this.data.invalidUser.username, this.data.invalidUser.password);
    cy.wait('@loginRequest').its('response.statusCode').should('eq', 302);
    submitPage.getErrorMessage().should('be.visible');
  });

  it('TC-L03: Failed login with empty password', function () {
    submitPage.login(this.data.validUser.username, null);
    cy.get('.oxd-input-group > .oxd-text').should('contain', 'Required');
  });

  it('TC-L04: Successful logout', function () {
    Cypress.on('uncaught:exception', (err, runnable) => {
    return false;
  });
    submitPage.login(this.data.validUser.username, this.data.validUser.password);
    dashboardPage.getDashboardHeader().should('be.visible');
    cy.intercept('GET', '**/auth/logout').as('logoutRequest');
    dashboardPage.logout();
    cy.wait('@logoutRequest').its('response.statusCode').should('eq', 302);
    submitPage.getUsernameInput().should('be.visible');
  });
});