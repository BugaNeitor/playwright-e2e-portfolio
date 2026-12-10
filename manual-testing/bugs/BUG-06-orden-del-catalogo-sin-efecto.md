# BUG-06: Cambiar el orden del catálogo no tiene efecto

| Campo | Valor |
|---|---|
| **Severidad** | Media |
| **Prioridad** | Media |
| **Usuarios** | `problem_user`, `error_user` |
| **Entorno** | Chromium 159 · Windows 10 · saucedemo.com (dic. 2026) |
| **Módulo** | Catálogo, selector de orden |
| **Reproducibilidad** | Siempre (2 de 2 intentos) |

## Pasos
1. Iniciar sesión con `problem_user`.
2. En el selector de orden, elegir **Name (Z to A)** y después **Price (high to low)**.

## Resultado esperado
Los productos se reordenan según el criterio elegido, como pasa con `standard_user`.

## Resultado obtenido
La lista **no cambia**: sigue en orden A→Z y el selector vuelve a mostrar "Name (A to Z)". No aparece ningún mensaje.

## Evidencia
![Catálogo sin reordenar después de elegir "Price (high to low)"](evidencias/bug-06-orden-sin-efecto.png)

## Hallazgo relacionado (problem_user)
Las 6 imágenes del catálogo muestran **la misma foto** (un archivo `sl-404…jpg`) en lugar de la de cada producto. Captura: [bug-07-imagenes-repetidas.png](evidencias/bug-07-imagenes-repetidas.png). La referencia con `standard_user` está en [referencia-standard-user.png](evidencias/referencia-standard-user.png).
