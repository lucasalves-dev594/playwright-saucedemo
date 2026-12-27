import { test, expect } from './fixtures';

/**
 * Os testes leem como o comportamento esperado, sem seletores no meio:
 * os seletores moram nos Page Objects (pasta `pages/`) e os usuários e
 * páginas prontas vêm das fixtures (`tests/fixtures.ts`).
 */
test.describe('Login', () => {
  test('login com sucesso leva ao inventário', async ({ page, loginPage, inventoryPage, standardUser }) => {
    await loginPage.goto();
    await loginPage.login(standardUser.username, standardUser.password);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toBeVisible();
  });

  test('login com senha inválida mostra mensagem de erro', async ({ loginPage, standardUser }) => {
    await loginPage.goto();
    await loginPage.login(standardUser.username, 'senha_errada');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match',
    );
  });

  test('login com usuário bloqueado mostra mensagem de erro', async ({ loginPage, lockedOutUser }) => {
    await loginPage.goto();
    await loginPage.login(lockedOutUser.username, lockedOutUser.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      'Sorry, this user has been locked out',
    );
  });
});

test.describe('Carrinho', () => {
  test('adiciona um produto ao carrinho', async ({ loggedInInventory, cartPage }) => {
    await loggedInInventory.addBackpackToCart();
    await loggedInInventory.goToCart();

    await expect(cartPage.backpackItem).toBeVisible();
    await expect(cartPage.cartBadge).toHaveText('1');
  });

  test('remove um produto do carrinho', async ({ loggedInInventory, cartPage }) => {
    await loggedInInventory.addBackpackToCart();
    await loggedInInventory.goToCart();
    await expect(cartPage.backpackItem).toBeVisible();

    await cartPage.removeBackpack();

    await expect(cartPage.backpackItem).toBeHidden();
    await expect(cartPage.cartBadge).toBeHidden();
  });
});
