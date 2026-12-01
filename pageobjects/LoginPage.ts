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

export class LoginPage {
  constructor(private readonly page: Page) {}

  private static readonly L = {
    usernameInput: { strategy: 'css', value: "input[name='username']", actionKind: 'textbox' as const },
    passwordInput: { strategy: 'css', value: "input[name='password']", actionKind: 'textbox' as const },
    loginButton: { strategy: 'css', value: "button[type='submit']", actionKind: 'button' as const }
  } as const;

  async fillUsername(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, LoginPage.L.usernameInput), value);
  }

  async fillPassword(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, LoginPage.L.passwordInput), value);
  }

  async clickLoginButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LoginPage.L.loginButton));
  }

  async expectUsernameVisible(): Promise<void> {
    await expectVisible(webLocator(this.page, LoginPage.L.usernameInput));
  }

  async expectPasswordVisible(): Promise<void> {
    await expectVisible(webLocator(this.page, LoginPage.L.passwordInput));
  }

  async expectLoginButtonVisible(): Promise<void> {
    await expectVisible(webLocator(this.page, LoginPage.L.loginButton));
  }

  async performLogin(username: string, password: string): Promise<void> {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLoginButton();
  }


  async fillUsernameInput(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, LoginPage.L.usernameInput), value);
  }

  async clearUsernameInput(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, LoginPage.L.usernameInput));
  }

  async typeTextUsernameInput(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, LoginPage.L.usernameInput), value);
  }

  async expectUsernameInputVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, LoginPage.L.usernameInput), timeoutMs);
  }

  async expectUsernameInputHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LoginPage.L.usernameInput), timeoutMs);
  }

  async expectUsernameInputText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LoginPage.L.usernameInput), expected, timeoutMs);
  }

  async expectUsernameInputContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LoginPage.L.usernameInput), substring, timeoutMs);
  }

  async expectUsernameInputValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LoginPage.L.usernameInput), value, timeoutMs);
  }

  async expectUsernameInputEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LoginPage.L.usernameInput), timeoutMs);
  }

  async expectUsernameInputDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LoginPage.L.usernameInput), timeoutMs);
  }

  async expectUsernameInputChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LoginPage.L.usernameInput), timeoutMs);
  }

  async expectUsernameInputUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LoginPage.L.usernameInput), timeoutMs);
  }

  async expectUsernameInputFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LoginPage.L.usernameInput), timeoutMs);
  }

  async expectUsernameInputCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LoginPage.L.usernameInput), count, timeoutMs);
  }

  async scrollUsernameInputIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LoginPage.L.usernameInput));
  }

  async fillPasswordInput(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, LoginPage.L.passwordInput), value);
  }

  async clearPasswordInput(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, LoginPage.L.passwordInput));
  }

  async typeTextPasswordInput(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, LoginPage.L.passwordInput), value);
  }

  async expectPasswordInputVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, LoginPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LoginPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LoginPage.L.passwordInput), expected, timeoutMs);
  }

  async expectPasswordInputContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LoginPage.L.passwordInput), substring, timeoutMs);
  }

  async expectPasswordInputValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LoginPage.L.passwordInput), value, timeoutMs);
  }

  async expectPasswordInputEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LoginPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LoginPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LoginPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LoginPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LoginPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LoginPage.L.passwordInput), count, timeoutMs);
  }

  async scrollPasswordInputIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LoginPage.L.passwordInput));
  }

  async doubleClickLoginButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LoginPage.L.loginButton));
  }

  async longPressLoginButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LoginPage.L.loginButton));
  }

  async expectLoginButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LoginPage.L.loginButton), timeoutMs);
  }

  async expectLoginButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LoginPage.L.loginButton), expected, timeoutMs);
  }

  async expectLoginButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LoginPage.L.loginButton), substring, timeoutMs);
  }

  async expectLoginButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LoginPage.L.loginButton), value, timeoutMs);
  }

  async expectLoginButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LoginPage.L.loginButton), timeoutMs);
  }

  async expectLoginButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LoginPage.L.loginButton), timeoutMs);
  }

  async expectLoginButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LoginPage.L.loginButton), timeoutMs);
  }

  async expectLoginButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LoginPage.L.loginButton), timeoutMs);
  }

  async expectLoginButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LoginPage.L.loginButton), timeoutMs);
  }

  async expectLoginButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LoginPage.L.loginButton), count, timeoutMs);
  }

  async scrollLoginButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LoginPage.L.loginButton));
  }

}
