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

export class CommonPage {
  constructor(private readonly page: Page) {}

  private static readonly L = {
    pimMainMenuLink: { strategy: 'role', value: 'PIM', role: 'link', actionKind: 'link' as const },
    pimAddEmployeeSubmenuLink: { strategy: 'role', value: 'Add Employee', role: 'link', actionKind: 'link' as const },
    pimEmployeeListSubmenuLink: { strategy: 'role', value: 'Employee List', role: 'link', actionKind: 'link' as const },
    toast: { strategy: 'css', value: '.oxd-toast', actionKind: 'generic' as const }
  } as const;

  async expectPimMenuVisible(): Promise<void> {
    await expectVisible(webLocator(this.page, CommonPage.L.pimMainMenuLink));
  }

  async clickPimMenu(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CommonPage.L.pimMainMenuLink));
  }

  async clickPimAddEmployee(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CommonPage.L.pimAddEmployeeSubmenuLink));
  }

  async clickPimEmployeeList(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CommonPage.L.pimEmployeeListSubmenuLink));
  }

  async expectToastVisible(): Promise<void> {
    await expectVisible(webLocator(this.page, CommonPage.L.toast));
  }

  async expectToastContainsText(text: string): Promise<void> {
    await expectContainsText(webLocator(this.page, CommonPage.L.toast), text);
  }

  async clickPimMainMenuLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CommonPage.L.pimMainMenuLink));
  }

  async doubleClickPimMainMenuLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CommonPage.L.pimMainMenuLink));
  }

  async longPressPimMainMenuLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CommonPage.L.pimMainMenuLink));
  }

  async expectPimMainMenuLinkVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, CommonPage.L.pimMainMenuLink), timeoutMs);
  }

  async expectPimMainMenuLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CommonPage.L.pimMainMenuLink), timeoutMs);
  }

  async expectPimMainMenuLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CommonPage.L.pimMainMenuLink), expected, timeoutMs);
  }

  async expectPimMainMenuLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CommonPage.L.pimMainMenuLink), substring, timeoutMs);
  }

  async expectPimMainMenuLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CommonPage.L.pimMainMenuLink), value, timeoutMs);
  }

  async expectPimMainMenuLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CommonPage.L.pimMainMenuLink), timeoutMs);
  }

  async expectPimMainMenuLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CommonPage.L.pimMainMenuLink), timeoutMs);
  }

  async expectPimMainMenuLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CommonPage.L.pimMainMenuLink), timeoutMs);
  }

  async expectPimMainMenuLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CommonPage.L.pimMainMenuLink), timeoutMs);
  }

  async expectPimMainMenuLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CommonPage.L.pimMainMenuLink), timeoutMs);
  }

  async expectPimMainMenuLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CommonPage.L.pimMainMenuLink), count, timeoutMs);
  }

  async scrollPimMainMenuLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CommonPage.L.pimMainMenuLink));
  }

  async clickPimAddEmployeeSubmenuLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CommonPage.L.pimAddEmployeeSubmenuLink));
  }

  async doubleClickPimAddEmployeeSubmenuLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CommonPage.L.pimAddEmployeeSubmenuLink));
  }

  async longPressPimAddEmployeeSubmenuLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CommonPage.L.pimAddEmployeeSubmenuLink));
  }

  async expectPimAddEmployeeSubmenuLinkVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, CommonPage.L.pimAddEmployeeSubmenuLink), timeoutMs);
  }

  async expectPimAddEmployeeSubmenuLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CommonPage.L.pimAddEmployeeSubmenuLink), timeoutMs);
  }

  async expectPimAddEmployeeSubmenuLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CommonPage.L.pimAddEmployeeSubmenuLink), expected, timeoutMs);
  }

  async expectPimAddEmployeeSubmenuLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CommonPage.L.pimAddEmployeeSubmenuLink), substring, timeoutMs);
  }

  async expectPimAddEmployeeSubmenuLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CommonPage.L.pimAddEmployeeSubmenuLink), value, timeoutMs);
  }

  async expectPimAddEmployeeSubmenuLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CommonPage.L.pimAddEmployeeSubmenuLink), timeoutMs);
  }

  async expectPimAddEmployeeSubmenuLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CommonPage.L.pimAddEmployeeSubmenuLink), timeoutMs);
  }

  async expectPimAddEmployeeSubmenuLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CommonPage.L.pimAddEmployeeSubmenuLink), timeoutMs);
  }

  async expectPimAddEmployeeSubmenuLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CommonPage.L.pimAddEmployeeSubmenuLink), timeoutMs);
  }

  async expectPimAddEmployeeSubmenuLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CommonPage.L.pimAddEmployeeSubmenuLink), timeoutMs);
  }

  async expectPimAddEmployeeSubmenuLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CommonPage.L.pimAddEmployeeSubmenuLink), count, timeoutMs);
  }

  async scrollPimAddEmployeeSubmenuLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CommonPage.L.pimAddEmployeeSubmenuLink));
  }

  async clickPimEmployeeListSubmenuLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CommonPage.L.pimEmployeeListSubmenuLink));
  }

  async doubleClickPimEmployeeListSubmenuLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CommonPage.L.pimEmployeeListSubmenuLink));
  }

  async longPressPimEmployeeListSubmenuLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CommonPage.L.pimEmployeeListSubmenuLink));
  }

  async expectPimEmployeeListSubmenuLinkVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, CommonPage.L.pimEmployeeListSubmenuLink), timeoutMs);
  }

  async expectPimEmployeeListSubmenuLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CommonPage.L.pimEmployeeListSubmenuLink), timeoutMs);
  }

  async expectPimEmployeeListSubmenuLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CommonPage.L.pimEmployeeListSubmenuLink), expected, timeoutMs);
  }

  async expectPimEmployeeListSubmenuLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CommonPage.L.pimEmployeeListSubmenuLink), substring, timeoutMs);
  }

  async expectPimEmployeeListSubmenuLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CommonPage.L.pimEmployeeListSubmenuLink), value, timeoutMs);
  }

  async expectPimEmployeeListSubmenuLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CommonPage.L.pimEmployeeListSubmenuLink), timeoutMs);
  }

  async expectPimEmployeeListSubmenuLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CommonPage.L.pimEmployeeListSubmenuLink), timeoutMs);
  }

  async expectPimEmployeeListSubmenuLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CommonPage.L.pimEmployeeListSubmenuLink), timeoutMs);
  }

  async expectPimEmployeeListSubmenuLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CommonPage.L.pimEmployeeListSubmenuLink), timeoutMs);
  }

  async expectPimEmployeeListSubmenuLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CommonPage.L.pimEmployeeListSubmenuLink), timeoutMs);
  }

  async expectPimEmployeeListSubmenuLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CommonPage.L.pimEmployeeListSubmenuLink), count, timeoutMs);
  }

  async scrollPimEmployeeListSubmenuLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CommonPage.L.pimEmployeeListSubmenuLink));
  }

  async clickToast(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CommonPage.L.toast));
  }

  async doubleClickToast(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CommonPage.L.toast));
  }

  async longPressToast(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CommonPage.L.toast));
  }

  async expectToastHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CommonPage.L.toast), timeoutMs);
  }

  async expectToastText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CommonPage.L.toast), expected, timeoutMs);
  }

  async expectToastValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CommonPage.L.toast), value, timeoutMs);
  }

  async expectToastEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CommonPage.L.toast), timeoutMs);
  }

  async expectToastDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CommonPage.L.toast), timeoutMs);
  }

  async expectToastChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CommonPage.L.toast), timeoutMs);
  }

  async expectToastUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CommonPage.L.toast), timeoutMs);
  }

  async expectToastFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CommonPage.L.toast), timeoutMs);
  }

  async expectToastCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CommonPage.L.toast), count, timeoutMs);
  }

  async scrollToastIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CommonPage.L.toast));
  }

}
