import { test as base, expect } from "@playwright/test";
import { AddEmployeePage } from "../pageobjects/AddEmployeePage";
import { CommonPage } from "../pageobjects/CommonPage";
import { EmployeeListPage } from "../pageobjects/EmployeeListPage";
import { LoginPage } from "../pageobjects/LoginPage";
import { PersonalDetailsPage } from "../pageobjects/PersonalDetailsPage";

type AppFixtures = {
  addEmployeePage: AddEmployeePage;
  commonPage: CommonPage;
  employeeListPage: EmployeeListPage;
  loginPage: LoginPage;
  personalDetailsPage: PersonalDetailsPage;
};

export const test = base.extend<AppFixtures>({
  addEmployeePage: async ({ page }, use) => {
    await use(new AddEmployeePage(page));
  },
  commonPage: async ({ page }, use) => {
    await use(new CommonPage(page));
  },
  employeeListPage: async ({ page }, use) => {
    await use(new EmployeeListPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  personalDetailsPage: async ({ page }, use) => {
    await use(new PersonalDetailsPage(page));
  },
});

export { expect };
