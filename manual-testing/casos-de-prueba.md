# Matriz de casos de prueba

Ejecución base con `standard_user` en Chromium (dic. 2026). La columna **Automatizado** indica qué test de `tests/` cubre el caso. Los casos que no conviene automatizar (visuales o de baja frecuencia) se dejan como manuales.

**Prioridad:** A = alta · M = media · B = baja. **Técnica:** PE = partición de equivalencia · TD = tabla de decisión · FN = flujo de negocio · EG = adivinanza de errores (*error guessing*).

## Login

| ID | Caso | Precondición | Pasos | Resultado esperado | Prior. | Técnica | Estado | Automatizado |
|---|---|---|---|---|---|---|---|---|
| CP-01 | Login válido | — | Usuario `standard_user` + contraseña válida → Login | Entra al catálogo con 6 productos | A | PE | ✅ Pasa | `login.spec.ts` |
| CP-02 | Usuario bloqueado | — | `locked_out_user` → Login | Mensaje "Sorry, this user has been locked out." y no entra | A | PE | ✅ Pasa | `login.spec.ts` |
| CP-03 | Usuario vacío | — | Solo contraseña → Login | "Username is required" | M | PE | ✅ Pasa | `login.spec.ts` |
| CP-04 | Contraseña vacía | — | Solo usuario → Login | "Password is required" | M | PE | ✅ Pasa | `login.spec.ts` |
| CP-05 | Credenciales incorrectas | — | Usuario válido + contraseña errónea | "…do not match any user…" | M | PE | ✅ Pasa | `login.spec.ts` |
| CP-06 | Acceso directo sin sesión | Sin sesión | Abrir `/inventory.html` | Vuelve al login con un mensaje | A | EG | ✅ Pasa | `login.spec.ts` |
| CP-07 | Logout | Logueado | Menú ☰ → Logout → botón "atrás" del navegador | Vuelve al login y no muestra el catálogo | M | FN | ✅ Pasa | Manual |

## Catálogo

| ID | Caso | Precondición | Pasos | Resultado esperado | Prior. | Técnica | Estado | Automatizado |
|---|---|---|---|---|---|---|---|---|
| CP-08 | Orden por nombre A→Z / Z→A | Logueado | Elegir cada opción del selector | Lista ordenada alfabéticamente en el sentido elegido | M | TD | ✅ Pasa | `inventory.spec.ts` |
| CP-09 | Orden por precio | Logueado | Precio menor→mayor y mayor→menor | Lista ordenada por precio | M | TD | ✅ Pasa | `inventory.spec.ts` |
| CP-10 | Detalle de producto correcto | Logueado | Clic en el nombre de cada producto | Se abre el detalle **del mismo** producto, con su precio | A | FN | ✅ Pasa | Manual |
| CP-11 | Imágenes de producto | Logueado | Revisar el catálogo | Cada producto muestra su propia imagen | B | EG | ✅ Pasa | `inventory.spec.ts` |
| CP-12 | Precio consistente | Logueado | Comparar precio del catálogo, detalle, carrito y resumen | El precio es el mismo en todas las pantallas | A | FN | ✅ Pasa | Parcial (`checkout.spec.ts`) |

## Carrito

| ID | Caso | Precondición | Pasos | Resultado esperado | Prior. | Técnica | Estado | Automatizado |
|---|---|---|---|---|---|---|---|---|
| CP-13 | Agregar y quitar actualiza el contador | Logueado | Agregar 2 productos y quitar 1 | El contador pasa a 2 y después a 1 | A | FN | ✅ Pasa | `inventory.spec.ts` |
| CP-14 | Agregar los 6 productos | Logueado | Add to cart en todos | Contador = 6 y los 6 en el carrito | M | EG | ✅ Pasa | Manual |
| CP-15 | Persistencia al recargar | Producto en carrito | F5 | El carrito conserva el producto | M | EG | ✅ Pasa | `checkout.spec.ts` |
| CP-16 | Reset App State | Productos en carrito | Menú ☰ → Reset App State | Carrito vacío y botones en "Add to cart" | B | FN | ✅ Pasa | Manual |

## Checkout

| ID | Caso | Precondición | Pasos | Resultado esperado | Prior. | Técnica | Estado | Automatizado |
|---|---|---|---|---|---|---|---|---|
| CP-17 | Compra completa con totales correctos | 2 productos en carrito | Checkout → datos válidos → Continue → Finish | Subtotal = suma de precios, Total = Subtotal + Tax, mensaje "Thank you for your order!" | A | FN | ✅ Pasa | `checkout.spec.ts` |
| CP-18 | Falta el nombre | Producto en carrito | Continue sin First Name | "First Name is required" | A | PE | ✅ Pasa | `checkout.spec.ts` |
| CP-19 | Falta el apellido | Producto en carrito | Continue sin Last Name | "Last Name is required" | A | PE | ✅ Pasa | `checkout.spec.ts` |
| CP-20 | Falta el código postal | Producto en carrito | Continue sin Zip | "Postal Code is required" | A | PE | ✅ Pasa | `checkout.spec.ts` |
| CP-21 | Cada campo guarda su valor | Producto en carrito | Completar los 3 campos uno por uno | Cada valor queda en su campo | A | EG | ✅ Pasa | Manual |
| CP-22 | Cancelar desde el resumen | En el resumen | Cancel | Vuelve al catálogo y el carrito se conserva | B | FN | ✅ Pasa | Manual |

## Los mismos casos con usuarios "con problemas"

Durante la [sesión exploratoria](sesion-exploratoria.md) se repitieron los casos de prioridad alta con otros usuarios del sitio:

| Caso | `problem_user` | `error_user` | `visual_user` |
|---|---|---|---|
| CP-08/09 Orden | ❌ [BUG-06](bugs/BUG-06-orden-del-catalogo-sin-efecto.md) | ❌ [BUG-06](bugs/BUG-06-orden-del-catalogo-sin-efecto.md) | ⚠️ por nombre sí; por precio no, porque los precios cambian en cada carga ([BUG-03](bugs/BUG-03-precio-distinto-al-cobrado.md)) |
| CP-10 Detalle correcto | ❌ [BUG-02](bugs/BUG-02-detalle-de-otro-producto.md) | ✅ | ✅ |
| CP-11 Imágenes | ❌ [ver BUG-06](bugs/BUG-06-orden-del-catalogo-sin-efecto.md#hallazgo-relacionado-problem_user) | ✅ | ✅ |
| CP-12 Precio consistente | ❌ el detalle es de otro producto ([BUG-02](bugs/BUG-02-detalle-de-otro-producto.md)) | ✅ | ❌ [BUG-03](bugs/BUG-03-precio-distinto-al-cobrado.md) |
| CP-13/14 Carrito | ❌ [BUG-05](bugs/BUG-05-carrito-no-agrega-ni-quita.md) | ❌ [BUG-05](bugs/BUG-05-carrito-no-agrega-ni-quita.md) | ✅ |
| CP-17 Compra completa | ❌ (bloqueada por BUG-01) | ❌ [BUG-04](bugs/BUG-04-finish-no-completa-la-compra.md) | ✅ |
| CP-19/21 Campos del checkout | ❌ [BUG-01](bugs/BUG-01-apellido-se-escribe-en-nombre.md) | ❌ [BUG-04](bugs/BUG-04-finish-no-completa-la-compra.md) | ✅ |
