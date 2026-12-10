# Playwright E2E Portfolio

[![Playwright Tests](https://github.com/BugaNeitor/playwright-e2e-portfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/BugaNeitor/playwright-e2e-portfolio/actions/workflows/playwright.yml)

Portfolio de QA con dos partes: **testing manual** (plan de pruebas, casos, sesión exploratoria y reportes de bugs) y un framework de automatización **E2E y de API** con **Playwright + TypeScript**, armado como lo armaría en un equipo real: Page Object Model, fixtures, sesión reutilizable, tests de API con validación de contratos, ejecución cross-browser y CI en GitHub Actions con el reporte publicado.

🧪 **QA manual:** [plan, 22 casos de prueba, sesión exploratoria y 6 bugs reportados con evidencia](manual-testing/)

📊 **Último reporte de ejecución:** https://buganeitor.github.io/playwright-e2e-portfolio/

> **EN:** QA portfolio: manual testing (test plan, test case matrix, exploratory session and 6 bug reports with evidence) plus an end-to-end and API test automation framework built with Playwright + TypeScript (Page Object Model, custom fixtures, reusable auth state, Zod contract testing, cross-browser runs and GitHub Actions CI with a published HTML report).

---

## Qué se prueba

| Suite | Aplicación | Qué cubre |
|---|---|---|
| `tests/e2e` | [Sauce Demo](https://www.saucedemo.com) (tienda de práctica) | Login (válido, bloqueado y particiones inválidas), orden del catálogo por nombre y precio, carrito, compra de punta a punta con **validación de totales**, campos obligatorios del checkout, persistencia del carrito, intercepción de red |
| `manual-testing` | Sauce Demo | Plan de pruebas, matriz de 22 casos (con qué test automatizado cubre cada uno), sesión exploratoria con los usuarios "con fallas" del sitio y **6 reportes de bugs** con pasos, severidad y capturas |
| `tests/api` | [Restful Booker](https://restful-booker.herokuapp.com/apidoc) | CRUD completo de reservas, autenticación por token, búsqueda, **contratos JSON con Zod** y casos negativos (403, 404, credenciales inválidas) |

Se ejecuta en **Chromium y Firefox**, y los tests marcados `@smoke` también en **emulación mobile** (Pixel 7).

## Decisiones de diseño

- **Page Object Model** (`pages/`): los tests hablan en el idioma del negocio (`addToCart`, `fillCustomer`) y los selectores viven en un solo lugar.
- **Fixtures propias** (`fixtures/test.ts`): cada test recibe sus Page Objects listos, sin `new` repetidos.
- **Login una sola vez** (`tests/auth.setup.ts`): un proyecto `setup` guarda la sesión con `storageState` y el resto de los tests arranca logueado. Más rápido y menos frágil.
- **Selectores estables**: `data-test` como `testIdAttribute` y `getByRole`, nunca XPath ni clases de CSS.
- **Tests parametrizados** para particiones de equivalencia (login inválido, campos faltantes, criterios de orden).
- **Reglas de negocio, no solo UI**: la compra verifica que subtotal = suma de precios y total = subtotal + impuesto.
- **Contratos de API con Zod**: si la API cambia la forma de una respuesta, el test falla con un mensaje claro.
- **Red controlada con `page.route`**: simula imágenes caídas para comprobar que la tienda sigue siendo usable.
- **CI**: verificación de tipos y suite completa en cada push y Pull Request, una corrida semanal programada y el reporte HTML publicado en GitHub Pages. En CI hay 2 reintentos y se guardan trace, video y screenshot de cada falla.

### Hallazgo documentado

Al entrar directo a `/inventory.html`, Sauce Demo responde **HTTP 404** aunque la aplicación se muestra bien (es una SPA servida como archivos estáticos). En un producto real esto se reportaría: afecta a SEO, monitoreo y a cualquier herramienta que confíe en el status code. El test de red lo deja documentado (`tests/e2e/network.spec.ts`).

## Cómo correrlo

```bash
npm ci
npx playwright install chromium firefox
npm test               # todo
npm run test:smoke     # solo @smoke
npm run test:api       # solo API
npm run report         # abre el reporte HTML
```

## Estructura

```
├── .github/workflows/playwright.yml   # CI + publicación del reporte
├── data/users.ts                      # usuarios de prueba (públicos del sitio demo)
├── fixtures/test.ts                   # test extendido con Page Objects
├── pages/                             # Page Objects
├── tests/
│   ├── auth.setup.ts                  # login único + storageState
│   ├── e2e/                           # UI
│   └── api/                           # API + esquemas Zod
└── playwright.config.ts               # proyectos: setup, chromium, firefox, mobile, api
```

## Uso de IA en este repo

Usé asistentes de IA (Claude, GitHub Copilot) para acelerar el armado: proponer casos borde y redactar la primera versión de algunos tests. Todo se revisó, se corrió y se ajustó a mano. Por ejemplo, el hallazgo del 404 salió de un test que falló y se analizó, no de la IA.

---

## Otros proyectos

El código de estos proyectos pertenece a los clientes o todavía no es público. Acá cuento qué hice en cada uno.

- **Deporturnos** — plataforma de reservas de turnos deportivos (freelance). Desarrollo de funcionalidades con IA y framework E2E con Playwright + TypeScript sobre los flujos críticos (registro, login, búsqueda, reserva y cancelación), tests de API y ejecución en GitHub Actions.
- **[Clean](https://www.cleanapp.com.ar/)** — turnos online para barberías (freelance). Desarrollo con IA desde etapas tempranas, testing funcional y exploratorio, y automatización de la regresión de los flujos críticos con Playwright.
- **BugaLand** *(proyecto personal, en desarrollo)* — consola de juegos party para jugar en la tele con joysticks o con el celular como control. Monorepo con React, TypeScript y Vite, con un motor propio, 15 juegos y control por celular vía WebRTC. Construido con desarrollo asistido por IA.

## Contacto

**Matías Bugarini** — QA Engineer · QA Automation · Desarrollo de software a medida con IA
[LinkedIn](https://www.linkedin.com/in/matias-bugarini-02a29b263/) · matibugarini@gmail.com
