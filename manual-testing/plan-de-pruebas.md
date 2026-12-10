# Plan de pruebas: Sauce Demo (Swag Labs)

| | |
|---|---|
| **Producto** | [Sauce Demo](https://www.saucedemo.com): tienda online de práctica |
| **Versión probada** | Sitio público, diciembre de 2026 |
| **Autor** | Matías Bugarini |
| **Tipo de prueba** | Funcional manual (por casos de prueba y exploratoria) + regresión automatizada |

## 1. Objetivo

Verificar que un cliente pueda **iniciar sesión, encontrar productos, armar el carrito y completar una compra con los montos correctos**, y detectar los defectos que lo impidan o que den una mala experiencia.

## 2. Alcance

**Dentro del alcance**
- Login y mensajes de error.
- Catálogo: listado, orden por nombre y por precio, detalle de producto.
- Carrito: agregar, quitar, persistencia al recargar.
- Checkout: datos del cliente, validaciones, resumen con subtotal, impuesto y total, y confirmación.
- Menú lateral: logout y "Reset App State".
- Comportamiento con los distintos usuarios de prueba que ofrece el sitio (`standard_user`, `problem_user`, `error_user`, `visual_user`, `performance_glitch_user`, `locked_out_user`).

**Fuera del alcance**
- Pagos reales (el sitio no tiene pasarela).
- Pruebas de carga y de seguridad.
- Accesibilidad en profundidad (solo se anotan observaciones).

## 3. Enfoque

1. **Diseño de casos** a partir de los flujos críticos del negocio, usando **particiones de equivalencia** (login y campos del checkout) y **tablas de decisión** (criterios de orden).
2. **Ejecución manual** de los casos con `standard_user` como línea base.
3. **Sesión exploratoria** con tiempo acotado, recorriendo los mismos flujos con los usuarios "con problemas" para encontrar defectos que los casos escritos no cubren.
4. **Reporte de defectos** con pasos, resultado esperado y obtenido, severidad, prioridad y evidencia.
5. **Automatización** de los casos de mayor valor y repetibles, que corren en cada push (ver `tests/`). La matriz de casos indica cuál está automatizado.

## 4. Priorización por riesgo

| Prioridad | Flujos | Por qué |
|---|---|---|
| Alta | Login, agregar al carrito, checkout y totales | Si fallan, no hay venta |
| Media | Orden del catálogo, detalle de producto, quitar del carrito | Afectan la conversión y la confianza |
| Baja | Menú, estilos, textos | Molestan pero no bloquean |

## 5. Entorno

- Navegadores: Chrome (escritorio) y Firefox. Mobile emulado (Pixel 7) para el smoke.
- Datos: usuarios públicos del sitio (figuran en la pantalla de login) y datos de cliente ficticios.

## 6. Criterios de entrada y salida

- **Entrada:** el sitio responde y el login de `standard_user` funciona.
- **Salida:** todos los casos de prioridad alta ejecutados, sin defectos críticos abiertos en el flujo de `standard_user`, y los defectos encontrados reportados.

## 7. Entregables

- [Matriz de casos de prueba](casos-de-prueba.md)
- [Sesión exploratoria](sesion-exploratoria.md)
- [Reportes de defectos](bugs/)
- [Resumen de ejecución](README.md#resumen-de-ejecución)
