# QA manual: Sauce Demo

Esta sección muestra el trabajo de QA **antes y además de** la automatización: planificar qué probar, diseñar los casos, explorar el producto y reportar defectos que un desarrollador pueda reproducir.

## Contenido

| Documento | Qué tiene |
|---|---|
| [Plan de pruebas](plan-de-pruebas.md) | Objetivo, alcance, enfoque, priorización por riesgo, entorno y criterios de salida |
| [Matriz de casos de prueba](casos-de-prueba.md) | 22 casos con técnica de diseño, prioridad, resultado y qué test automatizado los cubre |
| [Sesión exploratoria](sesion-exploratoria.md) | Misión, recorrido, notas y preguntas para el equipo |
| [Reportes de defectos](bugs/) | 6 bugs con pasos, resultado esperado y obtenido, severidad, prioridad y capturas |

## Resumen de ejecución

| | |
|---|---|
| Casos diseñados | 22 |
| Ejecutados con `standard_user` | 22 → **22 pasan** |
| Automatizados | 16 total o parcialmente (ver columna "Automatizado") |
| Defectos reportados | **6**: 3 críticos, 2 altos, 1 medio |

## Defectos

| ID | Título | Severidad | Usuario |
|---|---|---|---|
| [BUG-01](bugs/BUG-01-apellido-se-escribe-en-nombre.md) | El apellido se escribe en "First Name" y no se puede continuar | Crítica | `problem_user` |
| [BUG-02](bugs/BUG-02-detalle-de-otro-producto.md) | Al hacer clic en un producto se abre otro | Alta | `problem_user` |
| [BUG-03](bugs/BUG-03-precio-distinto-al-cobrado.md) | El precio del catálogo cambia en cada carga y no coincide con el cobrado | Crítica | `visual_user` |
| [BUG-04](bugs/BUG-04-finish-no-completa-la-compra.md) | "Finish" no completa la compra y el checkout avanza sin apellido | Crítica | `error_user` |
| [BUG-05](bugs/BUG-05-carrito-no-agrega-ni-quita.md) | Algunos productos no se agregan al carrito y "Remove" no los quita | Alta | `problem_user`, `error_user` |
| [BUG-06](bugs/BUG-06-orden-del-catalogo-sin-efecto.md) | Cambiar el orden del catálogo no tiene efecto | Media | `problem_user`, `error_user` |

## Criterio para decidir qué automatizar

- **Se automatiza:** lo que se repite en cada release y tiene un resultado verificable sin ambigüedad (login, validaciones del formulario, totales de la compra, orden del catálogo).
- **Queda manual:** lo visual, lo que cambia seguido o lo que se ejecuta pocas veces (alineación de elementos, logout con el botón "atrás" del navegador, Reset App State).

> Sauce Demo trae a propósito usuarios con fallas (`problem_user`, `error_user`, `visual_user`) para practicar. Igualmente, cada defecto se documentó como si fuera un producto real: severidad según el impacto en el negocio, pasos mínimos para reproducirlo y evidencia.
