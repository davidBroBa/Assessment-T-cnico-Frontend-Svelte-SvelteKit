# Customer Dashboard (SvelteKit)

Pantalla para consultar los clientes de una plataforma financiera: listado, filtro por
estado, búsqueda por nombre o email y detalle en un modal.

**Stack:** SvelteKit 3, Svelte 5 (runes), TypeScript estricto, CSS propio (sin framework),
Vitest (unit + componentes en navegador con Playwright), ESLint y Prettier.

## Ejecutar

Requisitos: Node.js 22 o superior.

```bash
npm install
npm run dev          # http://localhost:5173
```

La API se simula dentro de SvelteKit en `GET /api/customers` (12 clientes, 600 ms de latencia
para que se vea el estado de carga). Para revisar los demás estados sin tocar el código:

| URL                | Estado                                           |
| ------------------ | ------------------------------------------------ |
| `/`                | Listado normal                                   |
| `/?simulate=error` | Error de API (HTTP 500) con botón **Reintentar** |
| `/?simulate=empty` | Lista vacía                                      |

## Scripts

```bash
npm test             # 27 tests: lógica en Node y componentes en Chromium headless
npm run check        # svelte-check (tipos)
npm run lint         # Prettier + ESLint
npm run build        # build de producción
```

Los tests de componentes necesitan el navegador de Playwright la primera vez:
`npx playwright install chromium`.

## Estructura

```
src/
├── routes/
│   ├── +page.svelte                 # monta el dashboard y le inyecta el cliente HTTP
│   └── api/customers/+server.ts     # API REST simulada
└── lib/
    ├── customers/                   # dominio, sin UI
    │   ├── types.ts                 # Customer, CustomerStatus, etiquetas
    │   ├── schema.ts                # valida la respuesta de la API
    │   ├── api.ts                   # fetchCustomers + CustomerApiError tipado
    │   ├── filter.ts                # filtro por estado, búsqueda y conteos (funciones puras)
    │   ├── format.ts                # fechas en español
    │   └── customers-resource.svelte.ts  # estado reactivo loading / error / success
    ├── components/
    │   ├── CustomerDashboard.svelte # la pantalla: compone el resto
    │   ├── CustomerTable.svelte     # tabla, cards en móvil
    │   ├── StatusBadge.svelte       # <StatusBadge status="ACTIVE" />
    │   ├── StatusFilter.svelte      # Todos / Activos / Pendientes / Bloqueados
    │   ├── SearchField.svelte
    │   ├── CustomerDetailDialog.svelte  # "Ver detalle"
    │   ├── StateMessage.svelte      # vacío y error
    │   └── LoadingRows.svelte       # skeleton de carga
    └── server/                      # solo servidor: datos mock y handler
```

## Decisiones técnicas

- **Lógica fuera de los componentes.** Filtrado, conteos, validación y llamadas HTTP son
  funciones TypeScript puras en `lib/customers/`, probadas sin navegador. Los componentes
  solo componen y muestran.
- **Un solo estado para la petición.** `CustomersResource` expone una unión discriminada
  (`loading | error | success`), así que la UI nunca muestra a la vez "cargando" y "error".
  Cancela con `AbortController` la petición anterior si se recarga.
- **Validar en el borde.** La respuesta de la API se valida antes de usarse (`schema.ts`).
  Una respuesta mal formada se muestra como error, no rompe la pantalla. Los errores se
  tipan (`network`, `http`, `invalid-response`) y cada uno tiene su mensaje para el usuario.
- **Carga en el cliente.** Los datos se piden en el navegador para tener un estado de carga
  real y un botón de reintento. Con datos reales y SEO de por medio usaría una función
  `load` de SvelteKit con SSR.
- **Filtrado en el cliente.** Con este volumen es instantáneo y evita una petición por tecla.
  Con miles de clientes pasaría el filtro y la paginación al servidor
  (`GET /customers?status=&q=`).
- **Fuente de datos inyectada.** `CustomerDashboard` recibe un `loader`, de modo que los tests
  de componente prueban carga, error, reintento, vacío, filtros, búsqueda y modal sin servidor.
- **Responsive.** Desktop: tabla completa. Tablet (640–1023 px): el email pasa debajo del
  nombre para no cortar direcciones. Móvil (< 640 px): cada fila se convierte en card con la
  misma estructura HTML, solo cambia el CSS.
- **Accesibilidad.** El filtro usa radios nativos (teclado y lector de pantalla), el modal usa
  `<dialog>` nativo (foco atrapado, cierra con Esc o clic fuera) y los cambios de resultado se
  anuncian con `aria-live`. Respeta `prefers-reduced-motion`.
- **Búsqueda sin acentos ni mayúsculas.** "perez" encuentra a "Pérez".
- **Sin Tailwind.** Con pocas pantallas, CSS con variables y estilos por componente es más
  legible y no añade dependencias.

## Posibles mejoras

- Guardar filtro y búsqueda en la URL para poder compartir la vista.
- Paginación y ordenación por columna.
- Conectar con la API real (`backend-python-fastapi`) cambiando `CUSTOMERS_ENDPOINT`.
