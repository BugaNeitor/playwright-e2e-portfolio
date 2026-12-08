import { test, expect } from '../../fixtures/test';
import { STORAGE_STATE } from '../../data/users';

test.use({ storageState: STORAGE_STATE });

const customer = { firstName: 'Ana', lastName: 'García', postalCode: '7000' };

test.describe('Compra', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('compra de punta a punta con totales correctos @smoke', async ({ inventoryPage, cartPage, checkoutPage }) => {
    const products = ['Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'];
    let expectedSubtotal = 0;
    for (const p of products) expectedSubtotal += await inventoryPage.addToCart(p);

    await inventoryPage.openCart();
    await cartPage.expectProducts(products);
    await cartPage.checkout.click();

    await checkoutPage.fillCustomer(customer);
    const { subtotal, tax, total } = await checkoutPage.amounts();

    // Regla de negocio: el subtotal es la suma de los precios y el total = subtotal + impuesto.
    expect(subtotal).toBeCloseTo(expectedSubtotal, 2);
    expect(tax).toBeGreaterThan(0);
    expect(total).toBeCloseTo(subtotal + tax, 2);

    await checkoutPage.finish.click();
    await checkoutPage.expectOrderComplete();
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  const missing = [
    { field: 'nombre', data: { lastName: 'García', postalCode: '7000' }, error: 'First Name is required' },
    { field: 'apellido', data: { firstName: 'Ana', postalCode: '7000' }, error: 'Last Name is required' },
    { field: 'código postal', data: { firstName: 'Ana', lastName: 'García' }, error: 'Postal Code is required' },
  ];

  for (const { field, data, error } of missing) {
    test(`no avanza si falta el ${field}`, async ({ inventoryPage, cartPage, checkoutPage }) => {
      await inventoryPage.addToCart('Sauce Labs Onesie');
      await inventoryPage.openCart();
      await cartPage.checkout.click();
      await checkoutPage.fillCustomer(data);
      await expect(checkoutPage.error).toContainText(error);
    });
  }

  test('el carrito se mantiene al recargar la página', async ({ page, inventoryPage, cartPage }) => {
    await inventoryPage.addToCart('Sauce Labs Bolt T-Shirt');
    await page.reload();
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.openCart();
    await cartPage.expectProducts(['Sauce Labs Bolt T-Shirt']);
  });
});
