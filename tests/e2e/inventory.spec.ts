import { test, expect } from '../../fixtures/test';
import { STORAGE_STATE } from '../../data/users';
import type { SortOption } from '../../pages/InventoryPage';

test.use({ storageState: STORAGE_STATE });

test.describe('Catálogo', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  const byName = (a: string, b: string) => a.localeCompare(b);
  const cases: { option: SortOption; label: string; check: 'names' | 'prices'; compare: (a: any, b: any) => number }[] = [
    { option: 'az', label: 'nombre A→Z', check: 'names', compare: byName },
    { option: 'za', label: 'nombre Z→A', check: 'names', compare: (a, b) => byName(b, a) },
    { option: 'lohi', label: 'precio menor a mayor', check: 'prices', compare: (a, b) => a - b },
    { option: 'hilo', label: 'precio mayor a menor', check: 'prices', compare: (a, b) => b - a },
  ];

  for (const { option, label, check, compare } of cases) {
    test(`ordena por ${label}`, async ({ inventoryPage }) => {
      await inventoryPage.sortBy(option);
      const values = check === 'names' ? await inventoryPage.productNames() : await inventoryPage.productPrices();
      expect(values).toEqual([...values].sort(compare));
    });
  }

  test('el contador del carrito sube y baja al agregar y quitar @smoke', async ({ inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeFromCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.removeFromCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('todas las imágenes de producto cargan', async ({ page, inventoryPage }) => {
    const images = inventoryPage.items.locator('img');
    await expect(images).toHaveCount(6);
    // Verifica que cada imagen se haya descargado de verdad (ancho natural > 0).
    const widths = await images.evaluateAll((imgs) => imgs.map((i) => (i as HTMLImageElement).naturalWidth));
    expect(widths.every((w) => w > 0)).toBe(true);
    await expect(page).toHaveTitle('Swag Labs');
  });
});
