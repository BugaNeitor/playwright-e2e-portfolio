# Sesión exploratoria

| | |
|---|---|
| **Misión (charter)** | Explorar el recorrido de compra completo (catálogo → carrito → checkout) con los usuarios "con problemas" del sitio, para descubrir defectos que impidan comprar o que muestren información incorrecta. |
| **Fecha** | 10 de diciembre de 2026 |
| **Duración** | ~60 minutos |
| **Entorno** | Chromium 159 · Windows 10 · saucedemo.com |
| **Línea base** | `standard_user`, con el que todos los casos de la [matriz](casos-de-prueba.md) pasan |
| **Usuarios explorados** | `problem_user`, `error_user`, `visual_user`, `performance_glitch_user` |

## Cómo se hizo

Para cada usuario se repitió el mismo recorrido que con `standard_user`, comparando las pantallas una por una:

1. Login y primera vista del catálogo.
2. Detalle de cada producto.
3. Orden por nombre y por precio.
4. Agregar los 6 productos y después quitarlos.
5. Checkout completo, revisando que cada dato quede en su campo y que los montos sean coherentes.

Para no depender de la memoria, se usaron scripts de Playwright que repiten el recorrido, guardan capturas y comparan los valores entre usuarios. Así cada hallazgo queda con evidencia y se puede reproducir.

## Notas de la sesión

**`problem_user`**
- Las 6 imágenes del catálogo son la misma foto. → Observación (ver [BUG-06](bugs/BUG-06-orden-del-catalogo-sin-efecto.md))
- El clic en un producto abre el detalle de otro, y en un caso "ITEM NOT FOUND". → [BUG-02](bugs/BUG-02-detalle-de-otro-producto.md)
- El selector de orden no reordena. → [BUG-06](bugs/BUG-06-orden-del-catalogo-sin-efecto.md)
- Solo se pueden agregar 2 de 6 productos y no se pueden quitar. → [BUG-05](bugs/BUG-05-carrito-no-agrega-ni-quita.md)
- En el checkout, el apellido se escribe en el campo del nombre y no se puede avanzar. → [BUG-01](bugs/BUG-01-apellido-se-escribe-en-nombre.md)

**`error_user`**
- 3 productos no se agregan al carrito y "Remove" no funciona, sin ningún aviso. → [BUG-05](bugs/BUG-05-carrito-no-agrega-ni-quita.md)
- El orden no tiene efecto. → [BUG-06](bugs/BUG-06-orden-del-catalogo-sin-efecto.md)
- Last Name no acepta texto pero el checkout avanza igual, y Finish no hace nada. → [BUG-04](bugs/BUG-04-finish-no-completa-la-compra.md)

**`visual_user`**
- Los precios del catálogo cambian en cada carga y no coinciden con el detalle ni con el resumen. → [BUG-03](bugs/BUG-03-precio-distinto-al-cobrado.md)
- El ícono del carrito aparece encima del selector de orden y algunos títulos están desalineados (cosmético).
- La compra se puede completar.

**`performance_glitch_user`**
- El login y cada acción tardan varios segundos más que con `standard_user`. El catálogo, el orden y el carrito se pudieron usar, pero el checkout no se llegó a completar dentro del tiempo de la sesión. Queda pendiente para una próxima sesión y para medirlo con herramientas de performance (fuera del alcance de este plan).

## Preguntas para el equipo (lo que haría en un proyecto real)
- ¿Por qué el comportamiento depende del usuario? ¿Hay *feature flags* o configuraciones por cuenta que deberían probarse por separado?
- El sitio responde HTTP 404 al entrar directo a `/inventory.html` aunque la página se ve bien (ver el README principal). ¿Afecta al monitoreo?

## Resultado
**6 defectos reportados**: 3 críticos, 2 altos y 1 medio, más observaciones cosméticas y de performance. Los casos que encontraron estos defectos con `problem_user` y `error_user` son buenos candidatos a sumarse como tests automatizados de regresión.
