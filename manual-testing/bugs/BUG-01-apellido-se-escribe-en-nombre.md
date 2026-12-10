# BUG-01: En el checkout, el apellido se escribe en el campo "First Name" y no se puede continuar

| Campo | Valor |
|---|---|
| **Severidad** | Crítica (bloquea la compra) |
| **Prioridad** | Alta |
| **Usuario** | `problem_user` |
| **Entorno** | Chromium 159 · Windows 10 · saucedemo.com (dic. 2026) |
| **Módulo** | Checkout, paso 1 ("Your Information") |
| **Reproducibilidad** | Siempre (2 de 2 intentos) |

## Pasos
1. Iniciar sesión con `problem_user`.
2. Agregar "Sauce Labs Backpack" al carrito y abrir el carrito.
3. Hacer clic en **Checkout**.
4. Escribir `Ana` en **First Name**.
5. Hacer clic en **Last Name** y escribir `Garcia`.
6. Escribir `7000` en **Zip/Postal Code** y hacer clic en **Continue**.

## Resultado esperado
"Garcia" queda en el campo **Last Name** y el usuario pasa al resumen de la compra.

## Resultado obtenido
Lo que se escribe en **Last Name** reemplaza el contenido de **First Name** ("Ana" pasa a ser "Garcia") y **Last Name** queda vacío. Al continuar aparece *"Error: Last Name is required"*. **No hay forma de completar la compra.**

## Evidencia
![Formulario con el apellido en el campo nombre](evidencias/bug-01-apellido-en-campo-nombre.png)

## Notas
- Con `standard_user` el formulario funciona bien, así que el problema depende del usuario o de su configuración.
- Impacto: el 100 % de los clientes afectados abandonan en el último paso.
