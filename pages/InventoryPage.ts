import { expect, type Locator, type Page } from '@playwright/test';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage {
  readonly title: Locator;
  readonly items: Locator;
  readonly names: Locator;
  readonly prices: Locator;
  readonly sort: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title');
    this.items = page.getByTestId('inventory-item');
    this.names = page.getByTestId('inventory-item-name');
    this.prices = page.getByTestId('inventory-item-price');
    this.sort = page.getByTestId('product-sort-container');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  async goto() {
    await this.page.goto('/inventory.html');
    await expect(this.title).toHaveText('Products');
  }

  async sortBy(option: SortOption) {
    await this.sort.selectOption(option);
  }

  async productNames(): Promise<string[]> {
    return this.names.allInnerTexts();
  }

  async productPrices(): Promise<number[]> {
    const texts = await this.prices.allInnerTexts();
    return texts.map((t) => Number(t.replace('$', '')));
  }

  /** Agrega un producto por su nombre visible y devuelve su precio. */
  async addToCart(productName: string): Promise<number> {
    const card = this.items.filter({ hasText: productName });
    const price = Number((await card.getByTestId('inventory-item-price').innerText()).replace('$', ''));
    await card.getByRole('button', { name: 'Add to cart' }).click();
    return price;
  }

  async removeFromCart(productName: string) {
    await this.items.filter({ hasText: productName }).getByRole('button', { name: 'Remove' }).click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}
