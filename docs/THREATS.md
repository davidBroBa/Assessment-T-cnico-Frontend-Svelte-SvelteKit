# Modelo de amenazas — Customer Dashboard (SvelteKit)

## Alcance

Aplicación web que muestra clientes obtenidos de una API REST (simulada en `/api/customers`).
Datos mostrados: nombre, email, estado y fecha de registro.

## Activos

| Activo                             | Por qué importa                                    |
| ---------------------------------- | -------------------------------------------------- |
| Datos personales mostrados         | No deben filtrarse a terceros ni a otros orígenes. |
| Sesión del usuario en el navegador | Un XSS permitiría actuar en su nombre.             |

## Fronteras de confianza

1. **API → navegador.** La respuesta de la API se trata como no confiable aunque sea nuestra.
2. **URL → aplicación.** Los parámetros de la URL (`?simulate=`) son entrada del usuario.

## Amenazas y mitigaciones (STRIDE)

| #   | Amenaza                                                                   | Categoría              | Mitigación                                                                                                                                        | Verificación                             |
| --- | ------------------------------------------------------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| T1  | XSS por un nombre o email malicioso llegado de la API                     | Tampering              | Svelte escapa todo el texto interpolado; no se usa `{@html}`                                                                                      | Búsqueda de `{@html}`: 0 usos            |
| T2  | Respuesta de la API con forma inesperada que rompe la UI                  | Tampering / DoS        | `parseCustomers` valida tipos, status, fecha y email antes de usar los datos; si falla, se muestra un error controlado                            | `schema.spec.ts`, `api.spec.ts`          |
| T3  | Inyección en el enlace `mailto:` (p. ej. `a@b.com?cc=x@evil.com`)         | Tampering              | El email debe cumplir un patrón estricto; si no, la respuesta se rechaza                                                                          | `schema.spec.ts` (emails inseguros)      |
| T4  | Ejecución de scripts de terceros si se inyecta HTML                       | Elevation              | CSP: `default-src 'self'`, `script-src 'self'` con nonce/hash de SvelteKit, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`          | Configuración en `vite.config.ts`        |
| T5  | Clickjacking                                                              | Spoofing               | CSP `frame-ancestors 'none'` y `X-Frame-Options: DENY`                                                                                            | `security-headers.spec.ts`               |
| T6  | MIME sniffing, fuga del Referer y acceso a APIs del dispositivo           | Information disclosure | `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer` y `Permissions-Policy` que desactiva cámara, micrófono, geolocalización y pagos | `security-headers.spec.ts`               |
| T7  | Mostrar detalles técnicos del error al usuario                            | Information disclosure | `CustomerApiError` tipado; la UI solo muestra `userMessage` y nunca la traza ni el cuerpo del servidor                                            | `CustomerDashboard.svelte.spec.ts`       |
| T8  | Abuso del parámetro `?simulate=`                                          | Tampering              | Solo se aceptan `error` y `empty`; cualquier otro valor se ignora                                                                                 | `server.spec.ts`                         |
| T9  | Peticiones obsoletas que sobrescriben datos nuevos (condición de carrera) | Tampering              | `AbortController` cancela la petición anterior al recargar                                                                                        | Código de `customers-resource.svelte.ts` |
| T10 | Dependencias con vulnerabilidades conocidas                               | Supply chain           | `package-lock.json` versionado                                                                                                                    | `npm audit`: 0 vulnerabilidades          |
| T11 | Secretos en el cliente                                                    | Information disclosure | No hay claves ni tokens; los datos simulados viven en `src/lib/server` (solo servidor)                                                            | Búsqueda de secretos: 0 coincidencias    |

## Riesgos aceptados (fuera del alcance del assessment)

| Riesgo                                                                                    | Qué haría en producción                                                                 |
| ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| **Sin autenticación:** la API simulada es pública.                                        | Sesión con cookie `HttpOnly`, `Secure` y `SameSite`, y validación en `hooks.server.ts`. |
| **`style-src 'unsafe-inline'`:** necesario para los estilos que inyecta Vite.             | Endurecerlo en el build de producción.                                                  |
| **Datos personales en memoria del navegador mientras la página está abierta.**            | Aceptable: no se guardan en `localStorage` ni en cookies.                               |
| **Al conectar la API real (FastAPI),** su CORS debe permitir solo el origen del frontend. | Configurar ese CORS restringido en el backend.                                          |

## Cómo reproducir la verificación

```bash
npm test          # incluye schema, api y security-headers
npm run check
npm audit
```
