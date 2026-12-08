import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PASSWORD, STORAGE_STATE, USERS } from '../data/users';

/** Inicia sesión una sola vez y guarda la sesión: el resto de los tests arranca ya logueado. */
setup('iniciar sesión como standard_user', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(USERS.standard, PASSWORD);
  await expect(page).toHaveURL(/inventory\.html/);
  await page.context().storageState({ path: STORAGE_STATE });
});
