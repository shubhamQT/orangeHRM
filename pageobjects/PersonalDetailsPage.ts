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

export class PersonalDetailsPage {
  constructor(private readonly page: Page) {}

  private static readonly L = {
    heading: { strategy: 'css', value: 'h6:has-text("Personal Details")', actionKind: 'generic' as const }
  } as const;

  async expectHeadingVisible(): Promise<void> {
    await expectVisible(webLocator(this.page, PersonalDetailsPage.L.heading));
  }

  async expectHeadingHidden(): Promise<void> {
    await expectHidden(webLocator(this.page, PersonalDetailsPage.L.heading));
  }

  async clickHeading(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, PersonalDetailsPage.L.heading));
  }

  async doubleClickHeading(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, PersonalDetailsPage.L.heading));
  }

  async longPressHeading(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, PersonalDetailsPage.L.heading));
  }

  async expectHeadingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, PersonalDetailsPage.L.heading), expected, timeoutMs);
  }

  async expectHeadingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, PersonalDetailsPage.L.heading), substring, timeoutMs);
  }

  async expectHeadingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, PersonalDetailsPage.L.heading), value, timeoutMs);
  }

  async expectHeadingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, PersonalDetailsPage.L.heading), timeoutMs);
  }

  async expectHeadingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, PersonalDetailsPage.L.heading), timeoutMs);
  }

  async expectHeadingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, PersonalDetailsPage.L.heading), timeoutMs);
  }

  async expectHeadingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, PersonalDetailsPage.L.heading), timeoutMs);
  }

  async expectHeadingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, PersonalDetailsPage.L.heading), timeoutMs);
  }

  async expectHeadingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, PersonalDetailsPage.L.heading), count, timeoutMs);
  }

  async scrollHeadingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, PersonalDetailsPage.L.heading));
  }

}
