import { test, expect } from '@support/fixtures';
import env from '@support/env';
import testData from '@testdata/test-data.json';

test('Add employee (First+Last), verify success toast and redirect, then search by full name and verify table columns and row', { tag: ["@e2e","@functional","@smoke","@regression","@P0","@case-a1212e13-69c4-4da8-8bae-f4cec9cbe31a"] }, async ({ page, loginPage, commonPage, addEmployeePage, employeeListPage, personalDetailsPage }) => {
  await test.step('Open — Open login page', async () => {
    await page.goto('https://hrm.example.com/auth/login');
  });
  await test.step('Fill — Username input', async () => {
    await loginPage.fillUsername(env.username as string);
  });
  await test.step('Fill — Password input', async () => {
    await loginPage.fillPassword(env.password as string);
  });
  await test.step('Click — Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Assert visible — Main menu - PIM visible', async () => {
    await commonPage.expectPimMenuVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Add Employee', async () => {
    await commonPage.clickPimAddEmployee();
  });
  await test.step('Assert visible — Add Employee form - First Name', async () => {
    await addEmployeePage.expectFirstNameVisible();
  });
  await test.step('Fill — First Name', async () => {
    await addEmployeePage.fillFirstName(testData.addEmployeeFirstLastVerifySuccessToastAndRedirectThenSearchByFullNameAndVerifyTableColumnsAndRow.firstName);
  });
  await test.step('Fill — Last Name', async () => {
    await addEmployeePage.fillLastName(testData.addEmployeeFirstLastVerifySuccessToastAndRedirectThenSearchByFullNameAndVerifyTableColumnsAndRow.lastName);
  });
  await test.step('Click — Save button', async () => {
    await addEmployeePage.clickSaveButton();
  });
  await test.step('Assert visible — Success toast', async () => {
    await commonPage.expectToastVisible();
  });
  await test.step("Assert contains — Toast contains 'Success'", async () => {
    await commonPage.expectToastContainsText('Success');
  });
  await test.step("Assert contains — Toast contains 'Successfully Saved'", async () => {
    await commonPage.expectToastContainsText('Successfully Saved');
  });
  await test.step('Assert visible — Personal Details page heading', async () => {
    await personalDetailsPage.expectHeadingVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Employee List', async () => {
    await commonPage.clickPimEmployeeList();
  });
  await test.step('Assert visible — Employee List search panel', async () => {
    await employeeListPage.expectSearchPanelVisible();
  });
  await test.step('Fill — Employee Name search input', async () => {
    await employeeListPage.fillEmployeeName(testData.addEmployeeFirstLastVerifySuccessToastAndRedirectThenSearchByFullNameAndVerifyTableColumnsAndRow.employeeNameSearchInput);
  });
  await test.step('Click — Search button', async () => {
    await employeeListPage.clickSearch();
  });
  await test.step('Assert visible — Results table', async () => {
    await employeeListPage.expectResultsTableVisible();
  });
  await test.step('Assert contains — Header column - Id', async () => {
    await employeeListPage.expectHeaderContainsText('Id');
  });
  await test.step('Assert contains — Header column - First (& Middle) Name', async () => {
    await employeeListPage.expectHeaderContainsText('First (& Middle) Name');
  });
  await test.step('Assert contains — Header column - Last Name', async () => {
    await employeeListPage.expectHeaderContainsText('Last Name');
  });
  await test.step('Assert contains — Header column - Job Title', async () => {
    await employeeListPage.expectHeaderContainsText('Job Title');
  });
  await test.step('Assert contains — Header column - Employment Status', async () => {
    await employeeListPage.expectHeaderContainsText('Employment Status');
  });
  await test.step('Assert count greater than — At least 1 result row', async () => {
    await employeeListPage.expectResultRowCountGreaterThan(0);
  });
  await test.step('Assert contains — Row contains First Name', async () => {
    await employeeListPage.expectBodyContainsText(testData.addEmployeeFirstLastVerifySuccessToastAndRedirectThenSearchByFullNameAndVerifyTableColumnsAndRow.firstName);
  });
  await test.step('Assert contains — Row contains Last Name', async () => {
    await employeeListPage.expectBodyContainsText(testData.addEmployeeFirstLastVerifySuccessToastAndRedirectThenSearchByFullNameAndVerifyTableColumnsAndRow.lastName);
  });
});

test("Add employee with Middle Name and verify it appears in 'First (& Middle) Name' column", { tag: ["@e2e","@functional","@regression","@P1","@case-3a1edd01-306e-4d1c-b104-7c6c4aedaf7d"] }, async ({ page, loginPage, commonPage, addEmployeePage, employeeListPage, personalDetailsPage }) => {
  await test.step('Open — Open login page', async () => {
    await page.goto('https://hrm.example.com/auth/login');
  });
  await test.step('Fill — Username input', async () => {
    await loginPage.fillUsername(env.username as string);
  });
  await test.step('Fill — Password input', async () => {
    await loginPage.fillPassword(env.password as string);
  });
  await test.step('Click — Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Assert visible — Main menu - PIM visible', async () => {
    await commonPage.expectPimMenuVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Add Employee', async () => {
    await commonPage.clickPimAddEmployee();
  });
  await test.step('Assert visible — Add Employee form', async () => {
    await addEmployeePage.expectFirstNameVisible();
  });
  await test.step('Fill — First Name', async () => {
    await addEmployeePage.fillFirstName(testData.addEmployeeWithMiddleNameAndVerifyItAppearsInFirstMiddleNameColumn.firstName);
  });
  await test.step('Fill — Middle Name', async () => {
    await addEmployeePage.fillMiddleName(testData.addEmployeeWithMiddleNameAndVerifyItAppearsInFirstMiddleNameColumn.middleName);
  });
  await test.step('Fill — Last Name', async () => {
    await addEmployeePage.fillLastName(testData.addEmployeeWithMiddleNameAndVerifyItAppearsInFirstMiddleNameColumn.lastName);
  });
  await test.step('Click — Save button', async () => {
    await addEmployeePage.clickSaveButton();
  });
  await test.step('Assert visible — Success toast', async () => {
    await commonPage.expectToastVisible();
  });
  await test.step("Assert contains — Toast contains 'Success'", async () => {
    await commonPage.expectToastContainsText('Success');
  });
  await test.step('Assert visible — Personal Details page heading', async () => {
    await personalDetailsPage.expectHeadingVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Employee List', async () => {
    await commonPage.clickPimEmployeeList();
  });
  await test.step('Assert visible — Employee List search panel', async () => {
    await employeeListPage.expectSearchPanelVisible();
  });
  await test.step('Fill — Employee Name search input', async () => {
    await employeeListPage.fillEmployeeName(testData.addEmployeeWithMiddleNameAndVerifyItAppearsInFirstMiddleNameColumn.employeeNameSearchInput);
  });
  await test.step('Click — Search button', async () => {
    await employeeListPage.clickSearch();
  });
  await test.step('Assert visible — Results table', async () => {
    await employeeListPage.expectResultsTableVisible();
  });
  await test.step("Assert contains — Row contains 'Mia Q' in First (& Middle) Name column", async () => {
    await employeeListPage.expectBodyContainsText(`${testData.addEmployeeWithMiddleNameAndVerifyItAppearsInFirstMiddleNameColumn.firstName} ${testData.addEmployeeWithMiddleNameAndVerifyItAppearsInFirstMiddleNameColumn.middleName}`);
  });
  await test.step("Assert contains — Row contains Last Name 'Carver'", async () => {
    await employeeListPage.expectBodyContainsText(testData.addEmployeeWithMiddleNameAndVerifyItAppearsInFirstMiddleNameColumn.lastName);
  });
});

test('Add employee with custom Employee Id and find by Employee Id in Employee List', { tag: ["@e2e","@functional","@regression","@P1","@case-6585e7ee-77f3-46b6-b330-f536e2c74690"] }, async ({ page, loginPage, commonPage, addEmployeePage, employeeListPage, personalDetailsPage }) => {
  await test.step('Open — Open login page', async () => {
    await page.goto('https://hrm.example.com/auth/login');
  });
  await test.step('Fill — Username input', async () => {
    await loginPage.fillUsername(env.username as string);
  });
  await test.step('Fill — Password input', async () => {
    await loginPage.fillPassword(env.password as string);
  });
  await test.step('Click — Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Assert visible — Main menu - PIM visible', async () => {
    await commonPage.expectPimMenuVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Add Employee', async () => {
    await commonPage.clickPimAddEmployee();
  });
  await test.step('Assert visible — Add Employee form', async () => {
    await addEmployeePage.expectFirstNameVisible();
  });
  await test.step('Fill — First Name', async () => {
    await addEmployeePage.fillFirstName(testData.addEmployeeWithCustomEmployeeIdAndFindByEmployeeIdInEmployeeList.firstName);
  });
  await test.step('Fill — Last Name', async () => {
    await addEmployeePage.fillLastName(testData.addEmployeeWithCustomEmployeeIdAndFindByEmployeeIdInEmployeeList.lastName);
  });
  await test.step('Clear — Employee Id field - clear auto-suggested value', async () => {
    await addEmployeePage.clearEmployeeId();
  });
  await test.step('Fill — Employee Id field - set known value', async () => {
    await addEmployeePage.fillEmployeeId(testData.addEmployeeWithCustomEmployeeIdAndFindByEmployeeIdInEmployeeList.employeeIdFieldSetKnownValue);
  });
  await test.step('Click — Save button', async () => {
    await addEmployeePage.clickSaveButton();
  });
  await test.step('Assert visible — Success toast', async () => {
    await commonPage.expectToastVisible();
  });
  await test.step("Assert contains — Toast contains 'Successfully Saved'", async () => {
    await commonPage.expectToastContainsText('Successfully Saved');
  });
  await test.step('Assert visible — Personal Details page heading', async () => {
    await personalDetailsPage.expectHeadingVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Employee List', async () => {
    await commonPage.clickPimEmployeeList();
  });
  await test.step('Assert visible — Employee List search panel', async () => {
    await employeeListPage.expectSearchPanelVisible();
  });
  await test.step('Fill — Employee Id search input', async () => {
    await employeeListPage.fillEmployeeId(testData.addEmployeeWithCustomEmployeeIdAndFindByEmployeeIdInEmployeeList.employeeIdSearchInput);
  });
  await test.step('Click — Search button', async () => {
    await employeeListPage.clickSearch();
  });
  await test.step('Assert visible — Results table', async () => {
    await employeeListPage.expectResultsTableVisible();
  });
  await test.step('Assert contains — Row contains Employee Id', async () => {
    await employeeListPage.expectBodyContainsText(testData.addEmployeeWithCustomEmployeeIdAndFindByEmployeeIdInEmployeeList.employeeIdSearchInput);
  });
  await test.step('Assert contains — Row contains First Name', async () => {
    await employeeListPage.expectBodyContainsText(testData.addEmployeeWithCustomEmployeeIdAndFindByEmployeeIdInEmployeeList.firstName);
  });
  await test.step('Assert contains — Row contains Last Name', async () => {
    await employeeListPage.expectBodyContainsText(testData.addEmployeeWithCustomEmployeeIdAndFindByEmployeeIdInEmployeeList.lastName);
  });
  await test.step('Assert contains — Header column - Job Title present', async () => {
    await employeeListPage.expectHeaderContainsText('Job Title');
  });
  await test.step('Assert contains — Header column - Employment Status present', async () => {
    await employeeListPage.expectHeaderContainsText('Employment Status');
  });
});

test('Search by name is case-insensitive (add then search with different casing)', { tag: ["@e2e","@edgecase","@regression","@P2","@case-bf603fe5-f5f7-4084-8610-e9f61ef1adc7"] }, async ({ page, loginPage, commonPage, addEmployeePage, employeeListPage }) => {
  await test.step('Open — Open login page', async () => {
    await page.goto('https://hrm.example.com/auth/login');
  });
  await test.step('Fill — Username input', async () => {
    await loginPage.fillUsername(env.username as string);
  });
  await test.step('Fill — Password input', async () => {
    await loginPage.fillPassword(env.password as string);
  });
  await test.step('Click — Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Assert visible — Main menu - PIM visible', async () => {
    await commonPage.expectPimMenuVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Add Employee', async () => {
    await commonPage.clickPimAddEmployee();
  });
  await test.step('Assert visible — Add Employee form', async () => {
    await addEmployeePage.expectFirstNameVisible();
  });
  await test.step('Fill — First Name', async () => {
    await addEmployeePage.fillFirstName(testData.searchByNameIsCaseInsensitiveAddThenSearchWithDifferentCasing.firstName);
  });
  await test.step('Fill — Last Name', async () => {
    await addEmployeePage.fillLastName(testData.searchByNameIsCaseInsensitiveAddThenSearchWithDifferentCasing.lastName);
  });
  await test.step('Click — Save button', async () => {
    await addEmployeePage.clickSaveButton();
  });
  await test.step('Assert visible — Success toast', async () => {
    await commonPage.expectToastVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Employee List', async () => {
    await commonPage.clickPimEmployeeList();
  });
  await test.step('Assert visible — Employee List search panel', async () => {
    await employeeListPage.expectSearchPanelVisible();
  });
  await test.step('Fill — Employee Name search input (different casing)', async () => {
    await employeeListPage.fillEmployeeName(testData.searchByNameIsCaseInsensitiveAddThenSearchWithDifferentCasing.employeeNameSearchInputDifferentCasing);
  });
  await test.step('Click — Search button', async () => {
    await employeeListPage.clickSearch();
  });
  await test.step('Assert visible — Results table', async () => {
    await employeeListPage.expectResultsTableVisible();
  });
  await test.step('Assert count greater than — At least 1 result row', async () => {
    await employeeListPage.expectResultRowCountGreaterThan(0);
  });
  await test.step('Assert contains — Row contains original-cased name', async () => {
    await employeeListPage.expectBodyContainsText(testData.searchByNameIsCaseInsensitiveAddThenSearchWithDifferentCasing.firstName);
  });
  await test.step('Assert contains — Row contains last name', async () => {
    await employeeListPage.expectBodyContainsText(testData.searchByNameIsCaseInsensitiveAddThenSearchWithDifferentCasing.lastName);
  });
});

test('Add employee with single-character First and Last names and verify appears in list', { tag: ["@e2e","@edgecase","@regression","@P2","@case-1f5f47e5-9793-466c-8ff2-7909f7017314"] }, async ({ page, loginPage, commonPage, addEmployeePage, employeeListPage }) => {
  await test.step('Open — Open login page', async () => {
    await page.goto('https://hrm.example.com/auth/login');
  });
  await test.step('Fill — Username input', async () => {
    await loginPage.fillUsername(env.username as string);
  });
  await test.step('Fill — Password input', async () => {
    await loginPage.fillPassword(env.password as string);
  });
  await test.step('Click — Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Assert visible — Main menu - PIM visible', async () => {
    await commonPage.expectPimMenuVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Add Employee', async () => {
    await commonPage.clickPimAddEmployee();
  });
  await test.step('Assert visible — Add Employee form', async () => {
    await addEmployeePage.expectFirstNameVisible();
  });
  await test.step('Fill — First Name (1 char)', async () => {
    await addEmployeePage.fillFirstName(testData.addEmployeeWithSingleCharacterFirstAndLastNamesAndVerifyAppearsInList.firstName1Char);
  });
  await test.step('Fill — Last Name (1 char)', async () => {
    await addEmployeePage.fillLastName(testData.addEmployeeWithSingleCharacterFirstAndLastNamesAndVerifyAppearsInList.lastName1Char);
  });
  await test.step('Click — Save button', async () => {
    await addEmployeePage.clickSaveButton();
  });
  await test.step('Assert visible — Success toast', async () => {
    await commonPage.expectToastVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Employee List', async () => {
    await commonPage.clickPimEmployeeList();
  });
  await test.step('Assert visible — Employee List search panel', async () => {
    await employeeListPage.expectSearchPanelVisible();
  });
  await test.step('Fill — Employee Name search input', async () => {
    await employeeListPage.fillEmployeeName(testData.addEmployeeWithSingleCharacterFirstAndLastNamesAndVerifyAppearsInList.employeeNameSearchInput);
  });
  await test.step('Click — Search button', async () => {
    await employeeListPage.clickSearch();
  });
  await test.step("Assert contains — Row contains First Name 'A'", async () => {
    await employeeListPage.expectBodyContainsText(testData.addEmployeeWithSingleCharacterFirstAndLastNamesAndVerifyAppearsInList.firstName1Char);
  });
  await test.step("Assert contains — Row contains Last Name 'B'", async () => {
    await employeeListPage.expectBodyContainsText(testData.addEmployeeWithSingleCharacterFirstAndLastNamesAndVerifyAppearsInList.lastName1Char);
  });
});

test("Add employee with special characters in names (apostrophe and hyphen) and verify displayed correctly", { tag: ["@e2e","@edgecase","@regression","@P2","@case-5331fd1f-f1ae-43df-83ca-2f3eaff6019b"] }, async ({ page, loginPage, commonPage, addEmployeePage, employeeListPage }) => {
  await test.step('Open — Open login page', async () => {
    await page.goto('https://hrm.example.com/auth/login');
  });
  await test.step('Fill — Username input', async () => {
    await loginPage.fillUsername(env.username as string);
  });
  await test.step('Fill — Password input', async () => {
    await loginPage.fillPassword(env.password as string);
  });
  await test.step('Click — Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Assert visible — Main menu - PIM visible', async () => {
    await commonPage.expectPimMenuVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Add Employee', async () => {
    await commonPage.clickPimAddEmployee();
  });
  await test.step('Assert visible — Add Employee form', async () => {
    await addEmployeePage.expectFirstNameVisible();
  });
  await test.step("Fill — First Name with apostrophe", async () => {
    await addEmployeePage.fillFirstName(testData.addEmployeeWithSpecialCharactersInNamesApostropheAndHyphenAndVerifyDisplayedCorrectly.firstNameWithApostrophe);
  });
  await test.step('Fill — Last Name with hyphen', async () => {
    await addEmployeePage.fillLastName(testData.addEmployeeWithSpecialCharactersInNamesApostropheAndHyphenAndVerifyDisplayedCorrectly.lastNameWithHyphen);
  });
  await test.step('Click — Save button', async () => {
    await addEmployeePage.clickSaveButton();
  });
  await test.step('Assert visible — Success toast', async () => {
    await commonPage.expectToastVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Employee List', async () => {
    await commonPage.clickPimEmployeeList();
  });
  await test.step('Assert visible — Employee List search panel', async () => {
    await employeeListPage.expectSearchPanelVisible();
  });
  await test.step('Fill — Employee Name search input', async () => {
    await employeeListPage.fillEmployeeName(testData.addEmployeeWithSpecialCharactersInNamesApostropheAndHyphenAndVerifyDisplayedCorrectly.employeeNameSearchInput);
  });
  await test.step('Click — Search button', async () => {
    await employeeListPage.clickSearch();
  });
  await test.step('Assert contains — Row shows apostrophe correctly', async () => {
    await employeeListPage.expectBodyContainsText(testData.addEmployeeWithSpecialCharactersInNamesApostropheAndHyphenAndVerifyDisplayedCorrectly.firstNameWithApostrophe);
  });
  await test.step('Assert contains — Row shows hyphen correctly', async () => {
    await employeeListPage.expectBodyContainsText(testData.addEmployeeWithSpecialCharactersInNamesApostropheAndHyphenAndVerifyDisplayedCorrectly.lastNameWithHyphen);
  });
});

test('Add employee with accented/international characters in names and verify displayed correctly', { tag: ["@e2e","@edgecase","@regression","@P2","@case-ee3bab05-f62f-4f61-b5b1-28fa290fdbd4"] }, async ({ page, loginPage, commonPage, addEmployeePage, employeeListPage }) => {
  await test.step('Open — Open login page', async () => {
    await page.goto('https://hrm.example.com/auth/login');
  });
  await test.step('Fill — Username input', async () => {
    await loginPage.fillUsername(env.username as string);
  });
  await test.step('Fill — Password input', async () => {
    await loginPage.fillPassword(env.password as string);
  });
  await test.step('Click — Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Assert visible — Main menu - PIM visible', async () => {
    await commonPage.expectPimMenuVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Add Employee', async () => {
    await commonPage.clickPimAddEmployee();
  });
  await test.step('Assert visible — Add Employee form', async () => {
    await addEmployeePage.expectFirstNameVisible();
  });
  await test.step('Fill — First Name accented', async () => {
    await addEmployeePage.fillFirstName(testData.addEmployeeWithAccentedInternationalCharactersInNamesAndVerifyDisplayedCorrectly.firstNameAccented);
  });
  await test.step('Fill — Last Name accented', async () => {
    await addEmployeePage.fillLastName(testData.addEmployeeWithAccentedInternationalCharactersInNamesAndVerifyDisplayedCorrectly.lastNameAccented);
  });
  await test.step('Click — Save button', async () => {
    await addEmployeePage.clickSaveButton();
  });
  await test.step('Assert visible — Success toast', async () => {
    await commonPage.expectToastVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Employee List', async () => {
    await commonPage.clickPimEmployeeList();
  });
  await test.step('Assert visible — Employee List search panel', async () => {
    await employeeListPage.expectSearchPanelVisible();
  });
  await test.step('Fill — Employee Name search input', async () => {
    await employeeListPage.fillEmployeeName(testData.addEmployeeWithAccentedInternationalCharactersInNamesAndVerifyDisplayedCorrectly.employeeNameSearchInput);
  });
  await test.step('Click — Search button', async () => {
    await employeeListPage.clickSearch();
  });
  await test.step('Assert contains — Row shows First Name with accent', async () => {
    await employeeListPage.expectBodyContainsText(testData.addEmployeeWithAccentedInternationalCharactersInNamesAndVerifyDisplayedCorrectly.firstNameAccented);
  });
  await test.step('Assert contains — Row shows Last Name with diaeresis', async () => {
    await employeeListPage.expectBodyContainsText(testData.addEmployeeWithAccentedInternationalCharactersInNamesAndVerifyDisplayedCorrectly.lastNameAccented);
  });
});

test('Add employee with leading/trailing spaces in names and verify trimming in list', { tag: ["@e2e","@edgecase","@regression","@P2","@case-8a7cb96f-9088-4f42-92bf-04695b7144c4"] }, async ({ page, loginPage, commonPage, addEmployeePage, employeeListPage }) => {
  await test.step('Open — Open login page', async () => {
    await page.goto('https://hrm.example.com/auth/login');
  });
  await test.step('Fill — Username input', async () => {
    await loginPage.fillUsername(env.username as string);
  });
  await test.step('Fill — Password input', async () => {
    await loginPage.fillPassword(env.password as string);
  });
  await test.step('Click — Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Assert visible — Main menu - PIM visible', async () => {
    await commonPage.expectPimMenuVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Add Employee', async () => {
    await commonPage.clickPimAddEmployee();
  });
  await test.step('Assert visible — Add Employee form', async () => {
    await addEmployeePage.expectFirstNameVisible();
  });
  await test.step('Fill — First Name with spaces', async () => {
    await addEmployeePage.fillFirstName(`  ${testData.addEmployeeWithLeadingTrailingSpacesInNamesAndVerifyTrimmingInList.firstNameWithSpaces}  `);
  });
  await test.step('Fill — Last Name with spaces', async () => {
    await addEmployeePage.fillLastName(`  ${testData.addEmployeeWithLeadingTrailingSpacesInNamesAndVerifyTrimmingInList.lastNameWithSpaces}  `);
  });
  await test.step('Click — Save button', async () => {
    await addEmployeePage.clickSaveButton();
  });
  await test.step('Assert visible — Success toast', async () => {
    await commonPage.expectToastVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Employee List', async () => {
    await commonPage.clickPimEmployeeList();
  });
  await test.step('Assert visible — Employee List search panel', async () => {
    await employeeListPage.expectSearchPanelVisible();
  });
  await test.step('Fill — Employee Name search (trimmed)', async () => {
    await employeeListPage.fillEmployeeName(testData.addEmployeeWithLeadingTrailingSpacesInNamesAndVerifyTrimmingInList.employeeNameSearchTrimmed);
  });
  await test.step('Click — Search button', async () => {
    await employeeListPage.clickSearch();
  });
  await test.step('Assert contains — Row shows trimmed First Name', async () => {
    await employeeListPage.expectBodyContainsText(testData.addEmployeeWithLeadingTrailingSpacesInNamesAndVerifyTrimmingInList.firstNameWithSpaces);
  });
  await test.step('Assert contains — Row shows trimmed Last Name', async () => {
    await employeeListPage.expectBodyContainsText(testData.addEmployeeWithLeadingTrailingSpacesInNamesAndVerifyTrimmingInList.lastNameWithSpaces);
  });
});

test('Add two employees with same Last Name and verify multiple results appear when searching by last name', { tag: ["@e2e","@regression","@P2","@case-d1f1fe70-e36a-490b-a047-c5cd02d55f3f"] }, async ({ page, loginPage, commonPage, addEmployeePage, employeeListPage }) => {
  await test.step('Open — Open login page', async () => {
    await page.goto('https://hrm.example.com/auth/login');
  });
  await test.step('Fill — Username input', async () => {
    await loginPage.fillUsername(env.username as string);
  });
  await test.step('Fill — Password input', async () => {
    await loginPage.fillPassword(env.password as string);
  });
  await test.step('Click — Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Assert visible — Main menu - PIM visible', async () => {
    await commonPage.expectPimMenuVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Add Employee', async () => {
    await commonPage.clickPimAddEmployee();
  });
  await test.step('Assert visible — Add Employee form', async () => {
    await addEmployeePage.expectFirstNameVisible();
  });
  await test.step('Fill — First Employee - First Name', async () => {
    await addEmployeePage.fillFirstName(testData.addTwoEmployeesWithSameLastNameAndVerifyMultipleResultsAppearWhenSearchingByLastName.firstEmployeeFirstName);
  });
  await test.step('Fill — First Employee - Last Name (Shared)', async () => {
    await addEmployeePage.fillLastName(testData.addTwoEmployeesWithSameLastNameAndVerifyMultipleResultsAppearWhenSearchingByLastName.firstEmployeeLastNameShared);
  });
  await test.step('Click — Save button', async () => {
    await addEmployeePage.clickSaveButton();
  });
  await test.step('Assert visible — Success toast', async () => {
    await commonPage.expectToastVisible();
  });
  await test.step('Click — PIM > Add Employee (again)', async () => {
    await commonPage.clickPimAddEmployee();
  });
  await test.step('Assert visible — Add Employee form again', async () => {
    await addEmployeePage.expectFirstNameVisible();
  });
  await test.step('Fill — Second Employee - First Name', async () => {
    await addEmployeePage.fillFirstName(testData.addTwoEmployeesWithSameLastNameAndVerifyMultipleResultsAppearWhenSearchingByLastName.secondEmployeeFirstName);
  });
  await test.step('Fill — Second Employee - Last Name (Shared)', async () => {
    await addEmployeePage.fillLastName(testData.addTwoEmployeesWithSameLastNameAndVerifyMultipleResultsAppearWhenSearchingByLastName.secondEmployeeLastNameShared);
  });
  await test.step('Click — Save button', async () => {
    await addEmployeePage.clickSaveButton();
  });
  await test.step('Assert visible — Success toast', async () => {
    await commonPage.expectToastVisible();
  });
  await test.step('Click — PIM > Employee List', async () => {
    await commonPage.clickPimEmployeeList();
  });
  await test.step('Assert visible — Employee List search panel', async () => {
    await employeeListPage.expectSearchPanelVisible();
  });
  await test.step('Fill — Employee Name search (by last name only)', async () => {
    await employeeListPage.fillEmployeeName(testData.addTwoEmployeesWithSameLastNameAndVerifyMultipleResultsAppearWhenSearchingByLastName.employeeNameSearchByLastNameOnly);
  });
  await test.step('Click — Search button', async () => {
    await employeeListPage.clickSearch();
  });
  await test.step('Assert visible — Results table', async () => {
    await employeeListPage.expectResultsTableVisible();
  });
  await test.step('Assert count greater than — At least 2 rows with SharedLast', async () => {
    await employeeListPage.expectResultRowCountGreaterThan(1);
  });
  await test.step('Assert contains — Results include Alpha SharedLast', async () => {
    await employeeListPage.expectBodyContainsText(testData.addTwoEmployeesWithSameLastNameAndVerifyMultipleResultsAppearWhenSearchingByLastName.firstEmployeeFirstName);
  });
  await test.step('Assert contains — Results include Beta SharedLast', async () => {
    await employeeListPage.expectBodyContainsText(testData.addTwoEmployeesWithSameLastNameAndVerifyMultipleResultsAppearWhenSearchingByLastName.secondEmployeeFirstName);
  });
});

test('Validation error when First Name is missing on Add Employee', { tag: ["@negative","@regression","@P1","@case-2b392dce-7c00-430c-8378-16c28d5ae92d"] }, async ({ page, loginPage, commonPage, addEmployeePage, personalDetailsPage }) => {
  await test.step('Open — Open login page', async () => {
    await page.goto('https://hrm.example.com/auth/login');
  });
  await test.step('Fill — Username input', async () => {
    await loginPage.fillUsername(env.username as string);
  });
  await test.step('Fill — Password input', async () => {
    await loginPage.fillPassword(env.password as string);
  });
  await test.step('Click — Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Assert visible — Main menu - PIM visible', async () => {
    await commonPage.expectPimMenuVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Add Employee', async () => {
    await commonPage.clickPimAddEmployee();
  });
  await test.step('Assert visible — Add Employee form', async () => {
    await addEmployeePage.expectFirstNameVisible();
  });
  await test.step('Fill — Last Name only', async () => {
    await addEmployeePage.fillLastName(testData.validationErrorWhenFirstNameIsMissingOnAddEmployee.lastNameOnly);
  });
  await test.step('Click — Save button', async () => {
    await addEmployeePage.clickSaveButton();
  });
  await test.step('Assert contains — First Name required validation', async () => {
    await addEmployeePage.expectValidationContains('Required');
  });
  await test.step('Assert hidden — Personal Details heading not visible', async () => {
    await personalDetailsPage.expectHeadingHidden();
  });
});

test('Validation error when Last Name is missing on Add Employee', { tag: ["@negative","@regression","@P1","@case-8a1870f5-8349-4ac1-850b-d8c110df44a3"] }, async ({ page, loginPage, commonPage, addEmployeePage, personalDetailsPage }) => {
  await test.step('Open — Open login page', async () => {
    await page.goto('https://hrm.example.com/auth/login');
  });
  await test.step('Fill — Username input', async () => {
    await loginPage.fillUsername(env.username as string);
  });
  await test.step('Fill — Password input', async () => {
    await loginPage.fillPassword(env.password as string);
  });
  await test.step('Click — Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Assert visible — Main menu - PIM visible', async () => {
    await commonPage.expectPimMenuVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Add Employee', async () => {
    await commonPage.clickPimAddEmployee();
  });
  await test.step('Assert visible — Add Employee form', async () => {
    await addEmployeePage.expectFirstNameVisible();
  });
  await test.step('Fill — First Name only', async () => {
    await addEmployeePage.fillFirstName(testData.validationErrorWhenLastNameIsMissingOnAddEmployee.firstNameOnly);
  });
  await test.step('Click — Save button', async () => {
    await addEmployeePage.clickSaveButton();
  });
  await test.step('Assert contains — Last Name required validation', async () => {
    await addEmployeePage.expectValidationContains('Required');
  });
  await test.step('Assert hidden — Personal Details heading not visible', async () => {
    await personalDetailsPage.expectHeadingHidden();
  });
});

test('Validation errors when both First and Last Names are missing on Add Employee', { tag: ["@negative","@regression","@P1","@case-e90a4d93-5ff2-4769-a9f6-b849cfa98959"] }, async ({ page, loginPage, commonPage, addEmployeePage, personalDetailsPage }) => {
  await test.step('Open — Open login page', async () => {
    await page.goto('https://hrm.example.com/auth/login');
  });
  await test.step('Fill — Username input', async () => {
    await loginPage.fillUsername(env.username as string);
  });
  await test.step('Fill — Password input', async () => {
    await loginPage.fillPassword(env.password as string);
  });
  await test.step('Click — Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Assert visible — Main menu - PIM visible', async () => {
    await commonPage.expectPimMenuVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Add Employee', async () => {
    await commonPage.clickPimAddEmployee();
  });
  await test.step('Assert visible — Add Employee form', async () => {
    await addEmployeePage.expectFirstNameVisible();
  });
  await test.step('Click — Save button', async () => {
    await addEmployeePage.clickSaveButton();
  });
  await test.step('Assert contains — First Name required validation', async () => {
    await addEmployeePage.expectValidationContains('Required');
  });
  await test.step('Assert contains — Last Name required validation', async () => {
    await addEmployeePage.expectValidationContains('Required');
  });
  await test.step('Assert hidden — Personal Details heading not visible', async () => {
    await personalDetailsPage.expectHeadingHidden();
  });
});

test('Validation errors for whitespace-only First/Last Names on Add Employee', { tag: ["@negative","@edgecase","@regression","@P2","@case-eb2596d5-df3a-44bc-9c39-eb1cacfd1a65"] }, async ({ page, loginPage, commonPage, addEmployeePage, personalDetailsPage }) => {
  await test.step('Open — Open login page', async () => {
    await page.goto('https://hrm.example.com/auth/login');
  });
  await test.step('Fill — Username input', async () => {
    await loginPage.fillUsername(env.username as string);
  });
  await test.step('Fill — Password input', async () => {
    await loginPage.fillPassword(env.password as string);
  });
  await test.step('Click — Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Assert visible — Main menu - PIM visible', async () => {
    await commonPage.expectPimMenuVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Add Employee', async () => {
    await commonPage.clickPimAddEmployee();
  });
  await test.step('Assert visible — Add Employee form', async () => {
    await addEmployeePage.expectFirstNameVisible();
  });
  await test.step('Fill — First Name (spaces only)', async () => {
    await addEmployeePage.fillFirstName('   ');
  });
  await test.step('Fill — Last Name (spaces only)', async () => {
    await addEmployeePage.fillLastName('   ');
  });
  await test.step('Click — Save button', async () => {
    await addEmployeePage.clickSaveButton();
  });
  await test.step('Assert contains — Validation message shown', async () => {
    await addEmployeePage.expectValidationContains('Required');
  });
  await test.step('Assert hidden — Personal Details heading not visible', async () => {
    await personalDetailsPage.expectHeadingHidden();
  });
});

test("Search Employee List with non-existent Employee Id returns 'No Records Found'", { tag: ["@negative","@regression","@P2","@case-5a8565bc-fc2b-4daa-8964-dfd8fd663433"] }, async ({ page, loginPage, commonPage, employeeListPage }) => {
  await test.step('Open — Open login page', async () => {
    await page.goto('https://hrm.example.com/auth/login');
  });
  await test.step('Fill — Username input', async () => {
    await loginPage.fillUsername(env.username as string);
  });
  await test.step('Fill — Password input', async () => {
    await loginPage.fillPassword(env.password as string);
  });
  await test.step('Click — Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Assert visible — Main menu - PIM visible', async () => {
    await commonPage.expectPimMenuVisible();
  });
  await test.step('Click — Main menu - PIM', async () => {
    await commonPage.clickPimMenu();
  });
  await test.step('Click — PIM submenu - Employee List', async () => {
    await commonPage.clickPimEmployeeList();
  });
  await test.step('Assert visible — Employee List search panel', async () => {
    await employeeListPage.expectSearchPanelVisible();
  });
  await test.step('Fill — Employee Id search input', async () => {
    await employeeListPage.fillEmployeeId(testData.searchEmployeeListWithNonExistentEmployeeIdReturnsNoRecordsFound.employeeIdSearchInput);
  });
  await test.step('Click — Search button', async () => {
    await employeeListPage.clickSearch();
  });
  await test.step('Assert visible — Table body', async () => {
    await employeeListPage.expectTableBodyVisible();
  });
  await test.step("Assert contains — No Records Found message", async () => {
    await employeeListPage.expectBodyContainsText('No Records Found');
  });
});

test('Unauthorised user is redirected to Login when accessing Add Employee directly', { tag: ["@negative","@regression","@P1","@case-885bb9a4-ef2b-48f9-ad92-597a58b9562d"] }, async ({ page, loginPage }) => {
  await test.step('Open — Directly open Add Employee URL without login', async () => {
    await page.goto('https://hrm.example.com/pim/addEmployee');
  });
  await test.step('Assert visible — Login username input visible', async () => {
    await loginPage.expectUsernameVisible();
  });
  await test.step('Assert visible — Password input visible', async () => {
    await loginPage.expectPasswordVisible();
  });
  await test.step('Assert visible — Login button visible', async () => {
    await loginPage.expectLoginButtonVisible();
  });
});
