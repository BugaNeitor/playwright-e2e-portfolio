# BUG-02: Al hacer clic en un producto se abre el detalle de otro producto distinto

| Campo | Valor |
|---|---|
| **Severidad** | Alta |
| **Prioridad** | Alta |
| **Usuario** | `problem_user` |
| **Entorno** | Chromium 159 · Windows 10 · saucedemo.com (dic. 2026) |
| **Módulo** | Catálogo → Detalle de producto |
| **Reproducibilidad** | Siempre (2 de 2 intentos) |

## Pasos
1. Iniciar sesión con `problem_user`.
2. En el catálogo, hacer clic en el nombre **"Sauce Labs Backpack"**.

## Resultado esperado
Se abre el detalle de **Sauce Labs Backpack** ($29.99).

## Resultado obtenido
Se abre `inventory-item.html?id=5`, que corresponde a **Sauce Labs Fleece Jacket** ($49.99), y además sin imagen. El cliente puede terminar comprando un producto que no eligió.

## Alcance: pasa con los 6 productos

| Clic en | Se abre |
|---|---|
| Sauce Labs Backpack | Sauce Labs Fleece Jacket |
| Sauce Labs Bike Light | Sauce Labs Bolt T-Shirt |
| Sauce Labs Bolt T-Shirt | Sauce Labs Onesie |
| Sauce Labs Fleece Jacket | "ITEM NOT FOUND" |
| Sauce Labs Onesie | Test.allTheThings() T-Shirt (Red) |
| Test.allTheThings() T-Shirt (Red) | Sauce Labs Backpack |

El detalle siempre muestra el producto siguiente al elegido, y en el último caso uno que no existe.

## Evidencia
![Detalle de Fleece Jacket al hacer clic en Backpack](evidencias/bug-02-detalle-de-otro-producto.png)

## Notas
- Con `standard_user`, el mismo clic abre `?id=4` (Backpack), que es lo correcto.
- Sugerencia: revisar el mapeo entre el ítem del listado y el `id` del link.
