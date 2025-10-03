import SubmitPage from '../../../support/pageObjects/SubmitPage';
import ForgotPasswordPage from '../../../support/pageObjects/ForgotPasswordPage';

describe('OrangeHRM - Forgot Password Feature', () => {
  const submitPage = new SubmitPage();
  const forgotPasswordPage = new ForgotPasswordPage();

  beforeEach(function () {
    cy.fixture('userData').then((data) => {
      this.data = data;
      submitPage.visit(this.data.url);
    });
  });

  it('TC-FP01: Navigate to Forgot Password page successfully', () => {
    submitPage.getForgotPasswordLink().click();
    cy.url().should('include', 'requestPasswordResetCode');
  });
  
  it('TC-FP02: Request password reset with a valid username', function () {
    submitPage.getForgotPasswordLink().click();
    cy.intercept('POST', 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/requestResetPassword').as('resetRequest');
    forgotPasswordPage.requestReset(this.data.validUser.username);
    cy.wait('@resetRequest').its('response.statusCode').should('eq', 302);
    forgotPasswordPage.getSuccessMessageTitle().should('contain.text', this.data.forgotPassword.successMessage);
  });
});