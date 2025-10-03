class ForgotPasswordPage {
  getUsernameInput() {
    return cy.get('input[name="username"]');
  }

  getResetPasswordButton() {
    return cy.get('button[type="submit"]');
  }

  getSuccessMessageTitle() {
    return cy.get('.oxd-text--h6');
  }

  requestReset(username) {
    if (username) this.getUsernameInput().type(username);
    this.getResetPasswordButton().click();
  }
}
export default ForgotPasswordPage;