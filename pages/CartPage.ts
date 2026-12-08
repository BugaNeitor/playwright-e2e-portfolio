import { expect, type Locator, type Page } from '@playwright/test';

export class CartPage {
  readonly items: Locator;
  readonly checkout: Locator;
  readonly continueShopping: Locator;

  constructor(private readonly page: Page) {
    this.items = page.getByTestId('inventory-item');
    this.checkout = page.getByTestId('checkout');
    this.continueShopping = page.getByTestId('continue-shopping');
  }

  async expectProducts(names: string[]) {
    await expect(this.page).toHaveURL(/cart\.html/);
    await expect(this.items.getByTestId('inventory-item-name')).toHaveText(names);
  }
}
