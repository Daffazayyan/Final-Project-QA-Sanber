class DashboardPage {
  getDashboardHeader() {
    return cy.get('.oxd-topbar-header-breadcrumb > .oxd-text');
  }

  getDirectoryMenu() {
    return cy.get('a[href*="viewDirectory"]');
  }
  
  getUserDropdown() {
    return cy.get('.oxd-userdropdown-tab');
  }

  getLogoutButton() {
    return cy.contains('Logout');
  }

  logout() {
    this.getUserDropdown().click();
    this.getLogoutButton().click();
  }
}
export default DashboardPage;