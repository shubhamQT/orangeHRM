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

export class AddEmployeePage {
  constructor(private readonly page: Page) {}

  private static readonly L = {
    firstNameInput: { strategy: 'css', value: "input[name='firstName']", actionKind: 'textbox' as const },
    middleNameInput: { strategy: 'css', value: "input[name='middleName']", actionKind: 'textbox' as const },
    lastNameInput: { strategy: 'css', value: "input[name='lastName']", actionKind: 'textbox' as const },
    employeeIdInput: { strategy: 'css', value: "input[name='employeeId']", actionKind: 'textbox' as const },
    saveButton: { strategy: 'css', value: "form button[type='submit']", actionKind: 'button' as const },
    validationMessage: { strategy: 'css', value: 'form .oxd-input-field-error-message', actionKind: 'generic' as const }
  } as const;

  async expectFirstNameVisible(): Promise<void> {
    await expectVisible(webLocator(this.page, AddEmployeePage.L.firstNameInput));
  }

  async fillFirstName(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, AddEmployeePage.L.firstNameInput), value);
  }

  async fillMiddleName(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, AddEmployeePage.L.middleNameInput), value);
  }

  async fillLastName(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, AddEmployeePage.L.lastNameInput), value);
  }

  async clearEmployeeId(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, AddEmployeePage.L.employeeIdInput));
  }

  async fillEmployeeId(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, AddEmployeePage.L.employeeIdInput), value);
  }

  async clickSaveButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddEmployeePage.L.saveButton));
  }

  async expectValidationContains(text: string): Promise<void> {
    await expectContainsText(webLocator(this.page, AddEmployeePage.L.validationMessage), text);
  }

  async fillFirstNameInput(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, AddEmployeePage.L.firstNameInput), value);
  }

  async clearFirstNameInput(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, AddEmployeePage.L.firstNameInput));
  }

  async typeTextFirstNameInput(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, AddEmployeePage.L.firstNameInput), value);
  }

  async expectFirstNameInputVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AddEmployeePage.L.firstNameInput), timeoutMs);
  }

  async expectFirstNameInputHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddEmployeePage.L.firstNameInput), timeoutMs);
  }

  async expectFirstNameInputText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddEmployeePage.L.firstNameInput), expected, timeoutMs);
  }

  async expectFirstNameInputContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddEmployeePage.L.firstNameInput), substring, timeoutMs);
  }

  async expectFirstNameInputValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddEmployeePage.L.firstNameInput), value, timeoutMs);
  }

  async expectFirstNameInputEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddEmployeePage.L.firstNameInput), timeoutMs);
  }

  async expectFirstNameInputDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddEmployeePage.L.firstNameInput), timeoutMs);
  }

  async expectFirstNameInputChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddEmployeePage.L.firstNameInput), timeoutMs);
  }

  async expectFirstNameInputUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddEmployeePage.L.firstNameInput), timeoutMs);
  }

  async expectFirstNameInputFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddEmployeePage.L.firstNameInput), timeoutMs);
  }

  async expectFirstNameInputCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddEmployeePage.L.firstNameInput), count, timeoutMs);
  }

  async scrollFirstNameInputIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddEmployeePage.L.firstNameInput));
  }

  async fillMiddleNameInput(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, AddEmployeePage.L.middleNameInput), value);
  }

  async clearMiddleNameInput(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, AddEmployeePage.L.middleNameInput));
  }

  async typeTextMiddleNameInput(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, AddEmployeePage.L.middleNameInput), value);
  }

  async expectMiddleNameInputVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AddEmployeePage.L.middleNameInput), timeoutMs);
  }

  async expectMiddleNameInputHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddEmployeePage.L.middleNameInput), timeoutMs);
  }

  async expectMiddleNameInputText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddEmployeePage.L.middleNameInput), expected, timeoutMs);
  }

  async expectMiddleNameInputContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddEmployeePage.L.middleNameInput), substring, timeoutMs);
  }

  async expectMiddleNameInputValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddEmployeePage.L.middleNameInput), value, timeoutMs);
  }

  async expectMiddleNameInputEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddEmployeePage.L.middleNameInput), timeoutMs);
  }

  async expectMiddleNameInputDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddEmployeePage.L.middleNameInput), timeoutMs);
  }

  async expectMiddleNameInputChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddEmployeePage.L.middleNameInput), timeoutMs);
  }

  async expectMiddleNameInputUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddEmployeePage.L.middleNameInput), timeoutMs);
  }

  async expectMiddleNameInputFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddEmployeePage.L.middleNameInput), timeoutMs);
  }

  async expectMiddleNameInputCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddEmployeePage.L.middleNameInput), count, timeoutMs);
  }

  async scrollMiddleNameInputIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddEmployeePage.L.middleNameInput));
  }

  async fillLastNameInput(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, AddEmployeePage.L.lastNameInput), value);
  }

  async clearLastNameInput(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, AddEmployeePage.L.lastNameInput));
  }

  async typeTextLastNameInput(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, AddEmployeePage.L.lastNameInput), value);
  }

  async expectLastNameInputVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AddEmployeePage.L.lastNameInput), timeoutMs);
  }

  async expectLastNameInputHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddEmployeePage.L.lastNameInput), timeoutMs);
  }

  async expectLastNameInputText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddEmployeePage.L.lastNameInput), expected, timeoutMs);
  }

  async expectLastNameInputContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddEmployeePage.L.lastNameInput), substring, timeoutMs);
  }

  async expectLastNameInputValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddEmployeePage.L.lastNameInput), value, timeoutMs);
  }

  async expectLastNameInputEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddEmployeePage.L.lastNameInput), timeoutMs);
  }

  async expectLastNameInputDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddEmployeePage.L.lastNameInput), timeoutMs);
  }

  async expectLastNameInputChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddEmployeePage.L.lastNameInput), timeoutMs);
  }

  async expectLastNameInputUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddEmployeePage.L.lastNameInput), timeoutMs);
  }

  async expectLastNameInputFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddEmployeePage.L.lastNameInput), timeoutMs);
  }

  async expectLastNameInputCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddEmployeePage.L.lastNameInput), count, timeoutMs);
  }

  async scrollLastNameInputIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddEmployeePage.L.lastNameInput));
  }

  async fillEmployeeIdInput(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, AddEmployeePage.L.employeeIdInput), value);
  }

  async clearEmployeeIdInput(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, AddEmployeePage.L.employeeIdInput));
  }

  async typeTextEmployeeIdInput(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, AddEmployeePage.L.employeeIdInput), value);
  }

  async expectEmployeeIdInputVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AddEmployeePage.L.employeeIdInput), timeoutMs);
  }

  async expectEmployeeIdInputHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddEmployeePage.L.employeeIdInput), timeoutMs);
  }

  async expectEmployeeIdInputText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddEmployeePage.L.employeeIdInput), expected, timeoutMs);
  }

  async expectEmployeeIdInputContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddEmployeePage.L.employeeIdInput), substring, timeoutMs);
  }

  async expectEmployeeIdInputValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddEmployeePage.L.employeeIdInput), value, timeoutMs);
  }

  async expectEmployeeIdInputEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddEmployeePage.L.employeeIdInput), timeoutMs);
  }

  async expectEmployeeIdInputDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddEmployeePage.L.employeeIdInput), timeoutMs);
  }

  async expectEmployeeIdInputChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddEmployeePage.L.employeeIdInput), timeoutMs);
  }

  async expectEmployeeIdInputUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddEmployeePage.L.employeeIdInput), timeoutMs);
  }

  async expectEmployeeIdInputFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddEmployeePage.L.employeeIdInput), timeoutMs);
  }

  async expectEmployeeIdInputCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddEmployeePage.L.employeeIdInput), count, timeoutMs);
  }

  async scrollEmployeeIdInputIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddEmployeePage.L.employeeIdInput));
  }

  async doubleClickSaveButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddEmployeePage.L.saveButton));
  }

  async longPressSaveButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddEmployeePage.L.saveButton));
  }

  async expectSaveButtonVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AddEmployeePage.L.saveButton), timeoutMs);
  }

  async expectSaveButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddEmployeePage.L.saveButton), timeoutMs);
  }

  async expectSaveButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddEmployeePage.L.saveButton), expected, timeoutMs);
  }

  async expectSaveButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddEmployeePage.L.saveButton), substring, timeoutMs);
  }

  async expectSaveButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddEmployeePage.L.saveButton), value, timeoutMs);
  }

  async expectSaveButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddEmployeePage.L.saveButton), timeoutMs);
  }

  async expectSaveButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddEmployeePage.L.saveButton), timeoutMs);
  }

  async expectSaveButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddEmployeePage.L.saveButton), timeoutMs);
  }

  async expectSaveButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddEmployeePage.L.saveButton), timeoutMs);
  }

  async expectSaveButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddEmployeePage.L.saveButton), timeoutMs);
  }

  async expectSaveButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddEmployeePage.L.saveButton), count, timeoutMs);
  }

  async scrollSaveButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddEmployeePage.L.saveButton));
  }

  async clickValidationMessage(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddEmployeePage.L.validationMessage));
  }

  async doubleClickValidationMessage(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddEmployeePage.L.validationMessage));
  }

  async longPressValidationMessage(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddEmployeePage.L.validationMessage));
  }

  async expectValidationMessageVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AddEmployeePage.L.validationMessage), timeoutMs);
  }

  async expectValidationMessageHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddEmployeePage.L.validationMessage), timeoutMs);
  }

  async expectValidationMessageText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddEmployeePage.L.validationMessage), expected, timeoutMs);
  }

  async expectValidationMessageContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddEmployeePage.L.validationMessage), substring, timeoutMs);
  }

  async expectValidationMessageValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddEmployeePage.L.validationMessage), value, timeoutMs);
  }

  async expectValidationMessageEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddEmployeePage.L.validationMessage), timeoutMs);
  }

  async expectValidationMessageDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddEmployeePage.L.validationMessage), timeoutMs);
  }

  async expectValidationMessageChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddEmployeePage.L.validationMessage), timeoutMs);
  }

  async expectValidationMessageUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddEmployeePage.L.validationMessage), timeoutMs);
  }

  async expectValidationMessageFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddEmployeePage.L.validationMessage), timeoutMs);
  }

  async expectValidationMessageCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddEmployeePage.L.validationMessage), count, timeoutMs);
  }

  async scrollValidationMessageIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddEmployeePage.L.validationMessage));
  }

}
