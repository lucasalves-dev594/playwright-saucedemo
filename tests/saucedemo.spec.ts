import { test, expect, type Page } from '@playwright/test';

/**
 * O Sauce Demo é um site público de demonstração. As credenciais abaixo são
 * as divulgadas na própria página de login do site.
 */
async function login(page: Page, username: string, password: string) {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();
}

test.describe('Login', () => {
  test('login com sucesso leva ao inventário', async ({ page }) => {
    await login(page, 'standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByText('Products')).toBeVisible();
  });

  test('login com senha inválida mostra mensagem de erro', async ({ page }) => {
    await login(page, 'standard_user', 'senha_errada');

    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText(
      'Username and password do not match',
    );
  });

  test('login com usuário bloqueado mostra mensagem de erro', async ({ page }) => {
    await login(page, 'locked_out_user', 'secret_sauce');

    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText(
      'Sorry, this user has been locked out',
    );
  });
});

test.describe('Carrinho', () => {
  test.beforeEach(async ({ page }) => {
    await login(page, 'standard_user', 'secret_sauce');
  });

  test('adiciona um produto ao carrinho', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();

    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  });

  test('remove um produto do carrinho', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();

    await expect(page.getByText('Sauce Labs Backpack')).toBeHidden();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toBeHidden();
  });
});
