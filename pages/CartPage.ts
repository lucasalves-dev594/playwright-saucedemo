import { type Locator, type Page } from '@playwright/test';

/** Page Object da tela do carrinho do Sauce Demo. */
export class CartPage {
  readonly page: Page;
  readonly backpackItem: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.backpackItem = page.getByText('Sauce Labs Backpack');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async removeBackpack() {
    await this.page.locator('[data-test="remove-sauce-labs-backpack"]').click();
  }
}
