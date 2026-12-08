import { test, expect } from '../../fixtures/test';
import { STORAGE_STATE } from '../../data/users';

test.use({ storageState: STORAGE_STATE });

/**
 * Intercepción de red con page.route: simula fallas que en un entorno real
 * son difíciles de reproducir a mano.
 */
test.describe('Resiliencia ante fallas de red', () => {
  test('si las imágenes no cargan, el catálogo sigue siendo usable', async ({ page, inventoryPage }) => {
    await page.route(/\.(jpg|jpeg|png|webp)$/, (route) => route.abort());
    await inventoryPage.goto();

    await expect(inventoryPage.items).toHaveCount(6);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  // Hallazgo: saucedemo es una SPA y al entrar directo a /inventory.html el servidor
  // responde 404 aunque la app se renderiza bien. Ese documento se excluye a propósito;
  // lo que se valida es que no falle ningún recurso (scripts, estilos, imágenes).
  test('ningún recurso de la página falla en el flujo normal', async ({ page, inventoryPage }) => {
    const failed: string[] = [];
    page.on('response', (r) => {
      const isDocument = r.request().resourceType() === 'document';
      if (!isDocument && r.url().includes('saucedemo.com') && r.status() >= 400) failed.push(`${r.status()} ${r.url()}`);
    });
    await inventoryPage.goto();
    await inventoryPage.openCart();
    expect(failed).toEqual([]);
  });
});
