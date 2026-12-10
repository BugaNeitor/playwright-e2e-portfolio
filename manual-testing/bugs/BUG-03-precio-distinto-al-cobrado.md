# BUG-03: El precio del catálogo cambia en cada recarga y no coincide con el que se cobra

| Campo | Valor |
|---|---|
| **Severidad** | Crítica (información de precios incorrecta) |
| **Prioridad** | Alta |
| **Usuario** | `visual_user` |
| **Entorno** | Chromium 159 · Windows 10 · saucedemo.com (dic. 2026) |
| **Módulo** | Catálogo y Checkout (resumen) |
| **Reproducibilidad** | Siempre (2 de 2 intentos) |

## Pasos
1. Iniciar sesión con `visual_user` y anotar el precio de "Sauce Labs Backpack".
2. Recargar la página (F5) y volver a mirar el precio.
3. Agregar "Sauce Labs Backpack" al carrito y avanzar hasta el resumen del checkout.

## Resultado esperado
El precio es el mismo en el catálogo, en el carrito y en el resumen ($29.99, igual que para `standard_user`).

## Resultado obtenido
- El precio del catálogo **cambia en cada carga**: en una prueba la mochila figuraba a **$63.43** y al recargar, a **$97.36**. Pasa lo mismo con todos los productos, y por eso también falla el orden por precio.
- El **detalle del producto** también muestra otro precio: la Bike Light figuraba a $90.42 en el catálogo y a $9.99 en su detalle.
- En el resumen, el **Item total es $29.99**, o sea que **se cobra un precio distinto del que se mostró**.

## Evidencia
![Precios del catálogo para visual_user](evidencias/bug-03-precios-catalogo-visual-user.png)
![Resumen del checkout con el precio real](evidencias/bug-03-resumen-cobra-otro-precio.png)

## Notas
- Riesgo legal y de confianza: el precio exhibido tiene que coincidir con el cobrado.
- En la misma pantalla también se ven problemas visuales: el ícono del carrito está desplazado sobre el selector de orden, los títulos de algunos productos no están alineados y en la captura las imágenes todavía no se habían cargado.
