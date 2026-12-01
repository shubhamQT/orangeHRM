import type { Locator, Page } from '@playwright/test';
import {
  checkWhenVisible,
  clearWhenVisible,
  clickOpensNewPage,
  clickWhenVisible,
  closePage,
  doubleClickWhenVisible,
  expectChecked,
  expectContainsText,
  expectCount,
  expectCountGreaterThan,
  expectDisabled,
  expectEnabled,
  expectFocused,
  expectHidden,
  expectPageTitle,
  expectSelected,
  expectText,
  expectUnchecked,
  expectValue,
  expectVisible,
  fill,
  fillWhenVisible,
  getTextWhenVisible,
  goBack,
  hoverWhenVisible,
  longPressWhenVisible,
  navigateTo,
  scrollIntoView,
  scrollIntoViewWhenVisible,
  selectOptionWhenVisible,
  takeScreenshot,
  typeTextWhenVisible,
  uncheckWhenVisible,
  waitForHidden,
  waitForNewPage,
  waitForVisible,
  waitMs,
  webLocator,
} from "../support/web-actions";

export class EmployeeListPage {
  constructor(private readonly page: Page) {}

  private static readonly L = {
    searchButton: { strategy: 'role', value: 'Search', role: 'button', actionKind: 'button' as const },
    employeeNameInput: { strategy: 'css', value: "input[placeholder='Type for hints...']", actionKind: 'textbox' as const },
    employeeIdInput: { strategy: 'css', value: "form input[name='employeeId']", actionKind: 'textbox' as const },
    resultsTable: { strategy: 'css', value: '.oxd-table', actionKind: 'generic' as const },
    tableHeader: { strategy: 'css', value: '.oxd-table-header', actionKind: 'generic' as const },
    tableBody: { strategy: 'css', value: '.oxd-table-body', actionKind: 'generic' as const },
    tableRowCards: { strategy: 'css', value: '.oxd-table-body .oxd-table-card', actionKind: 'generic' as const }
  } as const;

  async expectSearchPanelVisible(): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeListPage.L.searchButton));
  }

  async fillEmployeeName(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, EmployeeListPage.L.employeeNameInput), value);
  }

  async fillEmployeeId(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, EmployeeListPage.L.employeeIdInput), value);
  }

  async clickSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeListPage.L.searchButton));
  }

  async expectResultsTableVisible(): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeListPage.L.resultsTable));
  }

  async expectHeaderContainsText(text: string): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeListPage.L.tableHeader), text);
  }

  async expectBodyContainsText(text: string): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeListPage.L.tableBody), text);
  }

  async expectResultRowCountGreaterThan(n: number): Promise<void> {
    await expectCountGreaterThan(webLocator(this.page, EmployeeListPage.L.tableRowCards), n);
  }

  async expectTableBodyVisible(): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeListPage.L.tableBody));
  }

  async clickSearchButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeListPage.L.searchButton));
  }

  async doubleClickSearchButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeListPage.L.searchButton));
  }

  async longPressSearchButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeListPage.L.searchButton));
  }

  async expectSearchButtonVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeListPage.L.searchButton), timeoutMs);
  }

  async expectSearchButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeListPage.L.searchButton), timeoutMs);
  }

  async expectSearchButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeListPage.L.searchButton), expected, timeoutMs);
  }

  async expectSearchButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeListPage.L.searchButton), substring, timeoutMs);
  }

  async expectSearchButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeListPage.L.searchButton), value, timeoutMs);
  }

  async expectSearchButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeListPage.L.searchButton), timeoutMs);
  }

  async expectSearchButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeListPage.L.searchButton), timeoutMs);
  }

  async expectSearchButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeListPage.L.searchButton), timeoutMs);
  }

  async expectSearchButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeListPage.L.searchButton), timeoutMs);
  }

  async expectSearchButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeListPage.L.searchButton), timeoutMs);
  }

  async expectSearchButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeListPage.L.searchButton), count, timeoutMs);
  }

  async scrollSearchButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeListPage.L.searchButton));
  }

  async fillEmployeeNameInput(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, EmployeeListPage.L.employeeNameInput), value);
  }

  async clearEmployeeNameInput(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, EmployeeListPage.L.employeeNameInput));
  }

  async typeTextEmployeeNameInput(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, EmployeeListPage.L.employeeNameInput), value);
  }

  async expectEmployeeNameInputVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeListPage.L.employeeNameInput), timeoutMs);
  }

  async expectEmployeeNameInputHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeListPage.L.employeeNameInput), timeoutMs);
  }

  async expectEmployeeNameInputText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeListPage.L.employeeNameInput), expected, timeoutMs);
  }

  async expectEmployeeNameInputContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeListPage.L.employeeNameInput), substring, timeoutMs);
  }

  async expectEmployeeNameInputValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeListPage.L.employeeNameInput), value, timeoutMs);
  }

  async expectEmployeeNameInputEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeListPage.L.employeeNameInput), timeoutMs);
  }

  async expectEmployeeNameInputDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeListPage.L.employeeNameInput), timeoutMs);
  }

  async expectEmployeeNameInputChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeListPage.L.employeeNameInput), timeoutMs);
  }

  async expectEmployeeNameInputUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeListPage.L.employeeNameInput), timeoutMs);
  }

  async expectEmployeeNameInputFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeListPage.L.employeeNameInput), timeoutMs);
  }

  async expectEmployeeNameInputCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeListPage.L.employeeNameInput), count, timeoutMs);
  }

  async scrollEmployeeNameInputIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeListPage.L.employeeNameInput));
  }

  async fillEmployeeIdInput(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, EmployeeListPage.L.employeeIdInput), value);
  }

  async clearEmployeeIdInput(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, EmployeeListPage.L.employeeIdInput));
  }

  async typeTextEmployeeIdInput(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, EmployeeListPage.L.employeeIdInput), value);
  }

  async expectEmployeeIdInputVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeListPage.L.employeeIdInput), timeoutMs);
  }

  async expectEmployeeIdInputHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeListPage.L.employeeIdInput), timeoutMs);
  }

  async expectEmployeeIdInputText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeListPage.L.employeeIdInput), expected, timeoutMs);
  }

  async expectEmployeeIdInputContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeListPage.L.employeeIdInput), substring, timeoutMs);
  }

  async expectEmployeeIdInputValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeListPage.L.employeeIdInput), value, timeoutMs);
  }

  async expectEmployeeIdInputEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeListPage.L.employeeIdInput), timeoutMs);
  }

  async expectEmployeeIdInputDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeListPage.L.employeeIdInput), timeoutMs);
  }

  async expectEmployeeIdInputChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeListPage.L.employeeIdInput), timeoutMs);
  }

  async expectEmployeeIdInputUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeListPage.L.employeeIdInput), timeoutMs);
  }

  async expectEmployeeIdInputFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeListPage.L.employeeIdInput), timeoutMs);
  }

  async expectEmployeeIdInputCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeListPage.L.employeeIdInput), count, timeoutMs);
  }

  async scrollEmployeeIdInputIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeListPage.L.employeeIdInput));
  }

  async clickResultsTable(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeListPage.L.resultsTable));
  }

  async doubleClickResultsTable(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeListPage.L.resultsTable));
  }

  async longPressResultsTable(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeListPage.L.resultsTable));
  }

  async expectResultsTableHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeListPage.L.resultsTable), timeoutMs);
  }

  async expectResultsTableText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeListPage.L.resultsTable), expected, timeoutMs);
  }

  async expectResultsTableContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeListPage.L.resultsTable), substring, timeoutMs);
  }

  async expectResultsTableValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeListPage.L.resultsTable), value, timeoutMs);
  }

  async expectResultsTableEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeListPage.L.resultsTable), timeoutMs);
  }

  async expectResultsTableDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeListPage.L.resultsTable), timeoutMs);
  }

  async expectResultsTableChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeListPage.L.resultsTable), timeoutMs);
  }

  async expectResultsTableUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeListPage.L.resultsTable), timeoutMs);
  }

  async expectResultsTableFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeListPage.L.resultsTable), timeoutMs);
  }

  async expectResultsTableCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeListPage.L.resultsTable), count, timeoutMs);
  }

  async scrollResultsTableIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeListPage.L.resultsTable));
  }

  async clickTableHeader(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeListPage.L.tableHeader));
  }

  async doubleClickTableHeader(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeListPage.L.tableHeader));
  }

  async longPressTableHeader(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeListPage.L.tableHeader));
  }

  async expectTableHeaderVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeListPage.L.tableHeader), timeoutMs);
  }

  async expectTableHeaderHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeListPage.L.tableHeader), timeoutMs);
  }

  async expectTableHeaderText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeListPage.L.tableHeader), expected, timeoutMs);
  }

  async expectTableHeaderContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeListPage.L.tableHeader), substring, timeoutMs);
  }

  async expectTableHeaderValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeListPage.L.tableHeader), value, timeoutMs);
  }

  async expectTableHeaderEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeListPage.L.tableHeader), timeoutMs);
  }

  async expectTableHeaderDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeListPage.L.tableHeader), timeoutMs);
  }

  async expectTableHeaderChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeListPage.L.tableHeader), timeoutMs);
  }

  async expectTableHeaderUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeListPage.L.tableHeader), timeoutMs);
  }

  async expectTableHeaderFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeListPage.L.tableHeader), timeoutMs);
  }

  async expectTableHeaderCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeListPage.L.tableHeader), count, timeoutMs);
  }

  async scrollTableHeaderIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeListPage.L.tableHeader));
  }

  async clickTableBody(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeListPage.L.tableBody));
  }

  async doubleClickTableBody(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeListPage.L.tableBody));
  }

  async longPressTableBody(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeListPage.L.tableBody));
  }

  async expectTableBodyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeListPage.L.tableBody), timeoutMs);
  }

  async expectTableBodyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeListPage.L.tableBody), expected, timeoutMs);
  }

  async expectTableBodyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeListPage.L.tableBody), substring, timeoutMs);
  }

  async expectTableBodyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeListPage.L.tableBody), value, timeoutMs);
  }

  async expectTableBodyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeListPage.L.tableBody), timeoutMs);
  }

  async expectTableBodyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeListPage.L.tableBody), timeoutMs);
  }

  async expectTableBodyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeListPage.L.tableBody), timeoutMs);
  }

  async expectTableBodyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeListPage.L.tableBody), timeoutMs);
  }

  async expectTableBodyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeListPage.L.tableBody), timeoutMs);
  }

  async expectTableBodyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeListPage.L.tableBody), count, timeoutMs);
  }

  async scrollTableBodyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeListPage.L.tableBody));
  }

  async clickTableRowCards(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeListPage.L.tableRowCards));
  }

  async doubleClickTableRowCards(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeListPage.L.tableRowCards));
  }

  async longPressTableRowCards(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeListPage.L.tableRowCards));
  }

  async expectTableRowCardsVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeListPage.L.tableRowCards), timeoutMs);
  }

  async expectTableRowCardsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeListPage.L.tableRowCards), timeoutMs);
  }

  async expectTableRowCardsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeListPage.L.tableRowCards), expected, timeoutMs);
  }

  async expectTableRowCardsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeListPage.L.tableRowCards), substring, timeoutMs);
  }

  async expectTableRowCardsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeListPage.L.tableRowCards), value, timeoutMs);
  }

  async expectTableRowCardsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeListPage.L.tableRowCards), timeoutMs);
  }

  async expectTableRowCardsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeListPage.L.tableRowCards), timeoutMs);
  }

  async expectTableRowCardsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeListPage.L.tableRowCards), timeoutMs);
  }

  async expectTableRowCardsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeListPage.L.tableRowCards), timeoutMs);
  }

  async expectTableRowCardsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeListPage.L.tableRowCards), timeoutMs);
  }

  async expectTableRowCardsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeListPage.L.tableRowCards), count, timeoutMs);
  }

  async scrollTableRowCardsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeListPage.L.tableRowCards));
  }

}
