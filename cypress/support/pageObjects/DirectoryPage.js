class DirectoryPage {
  getDirectoryHeader() {
    return cy.get('.oxd-topbar-header-breadcrumb > .oxd-text');
  }

  getEmployeeNameInput() {
    return cy.get('input[placeholder="Type for hints..."]');
  }

  getJobTitleDropdown1() {
    return cy.get('.oxd-select-text').first();
  }

  getJobTitleDropdown2() {
    return cy.get('.oxd-select-wrapper').first();
  }

  getSearchButton() {
    return cy.get('button[type="submit"]');
  }

  getResetButton() {
    return cy.get('button[type="button"]').contains('Reset');
  }

  getSearchResultMessage() {
    return cy.get('.orangehrm-horizontal-padding > .oxd-text');
  }

  searchByEmployeeName(name) {
    this.getEmployeeNameInput().type(name);
    cy.wait(2000);
    cy.get('.oxd-autocomplete-option').contains(name).click();
    this.getSearchButton().click();
  }
}
export default DirectoryPage;