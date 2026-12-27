import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

/**
 * Fixtures do projeto.
 *
 * Em vez de cada teste montar Page Objects e repetir credenciais, o teste
 * só pede o que precisa pelo nome (ex.: `loginPage`, `standardUser`) e o
 * Playwright entrega pronto. As credenciais são as públicas do Sauce Demo,
 * divulgadas na própria página de login do site.
 */
type User = {
  username: string;
  password: string;
};

type Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  standardUser: User;
  lockedOutUser: User;
  /** Inventário já com login feito como usuário padrão. */
  loggedInInventory: InventoryPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  standardUser: async ({}, use) => {
    await use({ username: 'standard_user', password: 'secret_sauce' });
  },

  lockedOutUser: async ({}, use) => {
    await use({ username: 'locked_out_user', password: 'secret_sauce' });
  },

  loggedInInventory: async ({ page, loginPage, inventoryPage, standardUser }, use) => {
    await loginPage.goto();
    await loginPage.login(standardUser.username, standardUser.password);
    await expect(page).toHaveURL(/inventory\.html/);
    await use(inventoryPage);
  },
});

export { expect };
