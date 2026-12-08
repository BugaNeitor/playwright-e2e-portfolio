import { test, expect } from '../../fixtures/test';
import { PASSWORD, USERS } from '../../data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('un usuario válido entra al catálogo @smoke', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(USERS.standard, PASSWORD);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('un usuario bloqueado ve el motivo y no entra', async ({ page, loginPage }) => {
    await loginPage.login(USERS.lockedOut, PASSWORD);
    await loginPage.expectError('Sorry, this user has been locked out.');
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  // Particiones de equivalencia: campos vacíos y credenciales incorrectas.
  const invalid = [
    { caso: 'usuario vacío', user: '', pass: PASSWORD, error: 'Username is required' },
    { caso: 'contraseña vacía', user: USERS.standard, pass: '', error: 'Password is required' },
    { caso: 'contraseña incorrecta', user: USERS.standard, pass: 'wrong', error: 'do not match any user' },
    { caso: 'usuario inexistente', user: 'no_existe', pass: PASSWORD, error: 'do not match any user' },
  ];

  for (const { caso, user, pass, error } of invalid) {
    test(`rechaza el login con ${caso}`, async ({ loginPage }) => {
      await loginPage.login(user, pass);
      await loginPage.expectError(error);
    });
  }

  test('no se puede entrar al catálogo sin sesión', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');
    await loginPage.expectError("You can only access '/inventory.html' when you are logged in.");
  });
});
