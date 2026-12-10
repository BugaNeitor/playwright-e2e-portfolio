# BUG-04: El botón "Finish" no completa la compra (y el checkout avanza sin apellido)

| Campo | Valor |
|---|---|
| **Severidad** | Crítica (bloquea la compra) |
| **Prioridad** | Alta |
| **Usuario** | `error_user` |
| **Entorno** | Chromium 159 · Windows 10 · saucedemo.com (dic. 2026) |
| **Módulo** | Checkout, pasos 1 y 2 |
| **Reproducibilidad** | Siempre (2 de 2 intentos) |

## Pasos
1. Iniciar sesión con `error_user`.
2. Agregar "Sauce Labs Backpack" al carrito → **Checkout**.
3. Completar First Name `Ana`, Last Name `Garcia`, Zip `7000` → **Continue**.
4. En el resumen, hacer clic en **Finish**.

## Resultado esperado
- Paso 3: el apellido queda cargado.
- Paso 4: se muestra *"Thank you for your order!"* y el carrito queda vacío.

## Resultado obtenido
- Paso 3: el campo **Last Name no acepta texto** (queda vacío), pero **el sistema deja avanzar igual**: la validación de campo obligatorio no se aplica.
- Paso 4: **Finish no hace nada**. La página sigue en `checkout-step-two.html`, sin mensaje de error, y la compra nunca se confirma.

## Evidencia
![Formulario con Last Name vacío](evidencias/bug-04-checkout-sin-apellido.png)
![Resumen después de hacer clic en Finish](evidencias/bug-04-finish-no-responde.png)

## Notas
- Son dos defectos en el mismo flujo, pero se reportan juntos porque juntos impiden la compra. En un tracker real conviene separarlos en dos tickets enlazados.
- En la consola aparece un 404 de un recurso al cargar la página.
