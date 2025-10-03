import SubmitPage from '../../../support/pageObjects/SubmitPage';
import DashboardPage from '../../../support/pageObjects/DashboardPage';
import DirectoryPage from '../../../support/pageObjects/DirectoryPage';

describe('OrangeHRM - Directory Feature', () => {
  const submitPage = new SubmitPage();
  const dashboardPage = new DashboardPage();
  const directoryPage = new DirectoryPage();

  beforeEach(function () {
    cy.fixture('userData').then((data) => {
      this.data = data;
      submitPage.visit(this.data.url);
      submitPage.login(this.data.validUser.username, this.data.validUser.password);
      dashboardPage.getUserDropdown().should('be.visible');
    });
  });
  
  it('TC-D01: Navigate to Directory page successfully', function () {
    dashboardPage.getDirectoryMenu().click();
    directoryPage.getDirectoryHeader().should('contain.text', 'Directory');
  });

  it('TC-D02: Search for an employee by Job Title', function () {
    dashboardPage.getDirectoryMenu().click();
    cy.intercept('GET', '**/api/v2/directory/employees**').as('searchEmployee');
    directoryPage.getJobTitleDropdown2().click();
    cy.contains('.oxd-select-option', this.data.directorySearch.jobTitle).click();
    directoryPage.getSearchButton().click();
    cy.wait('@searchEmployee').its('response.statusCode').should('eq', 200);
    directoryPage.getSearchResultMessage().should('contain.text', 'Records Found');
  });
  
  it('TC-D03: Search for an employee that does not exist', function () {
    dashboardPage.getDirectoryMenu().click();
    const nonExistentName = 'NonExistentEmployeeXYZ';
    cy.intercept({
        method: 'GET',
        pathname: '**/api/v2/directory/employees',
        query: {
        nameOrId: nonExistentName
        }
    }).as('specificSearch');
    directoryPage.getEmployeeNameInput().type(`${nonExistentName}{enter}`);
    cy.wait('@specificSearch').then((interception) => {
        expect(interception.request.url).to.include(nonExistentName);
        expect(interception.response.body.meta.total).to.eq(0);
    });
  });
});