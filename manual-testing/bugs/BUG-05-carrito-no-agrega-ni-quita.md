# BUG-05: Algunos productos no se agregan al carrito y "Remove" no los quita

| Campo | Valor |
|---|---|
| **Severidad** | Alta |
| **Prioridad** | Alta |
| **Usuarios** | `problem_user`, `error_user` |
| **Entorno** | Chromium 159 · Windows 10 · saucedemo.com (dic. 2026) |
| **Módulo** | Catálogo y Carrito |
| **Reproducibilidad** | Siempre (2 de 2 intentos) |

## Pasos
1. Iniciar sesión con `error_user`.
2. Hacer clic en **Add to cart** en los 6 productos.
3. Hacer clic en **Remove** en los productos que se agregaron.

## Resultado esperado
Los 6 productos se agregan (contador del carrito = 6) y al quitarlos el contador vuelve a 0.

## Resultado obtenido
- **3 de 6 productos no se agregan** (Bolt T-Shirt, Fleece Jacket, Test.allTheThings() T-Shirt): el botón no cambia y no aparece ningún aviso. El contador queda en 3.
- **Remove no quita nada**: el contador sigue en 3 y esos productos llegan al checkout aunque el usuario los haya quitado.
- Con `problem_user` pasa algo parecido: solo se agregan 2 de 6 y tampoco se pueden quitar.

## Evidencia
![Catálogo con solo algunos productos agregados](evidencias/bug-05-no-agrega-al-carrito.png)

## Notas
- Es grave que falle sin avisar: el cliente cree que agregó o quitó algo y paga otra cosa.
