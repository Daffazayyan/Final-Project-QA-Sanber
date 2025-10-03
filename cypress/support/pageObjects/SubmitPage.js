class SubmitPage {
  visit(url) {
    cy.visit(url);
  }

  getUsernameInput() {
    return cy.get('input[name="username"]');
  }

  getPasswordInput() {
    return cy.get('input[name="password"]');
  }

  getLoginButton() {
    return cy.get('button[type="submit"]');
  }

  getForgotPasswordLink() {
    return cy.get('.orangehrm-login-forgot-header');
  }

  getErrorMessage() {
    return cy.get('.oxd-alert-content-text');
  }

  login(username, password) {
    if (username) this.getUsernameInput().type(username);
    if (password) this.getPasswordInput().type(password);
    this.getLoginButton().click();
  }
}
export default SubmitPage;