# Senderos 2.0 · Guion de la presentación (5 minutos)

**El viaje de una URL: `/refugios/refugio-roca-alta/reservar`**, desde que se escribe hasta que se pinta la página.

## 1. Se escribe la URL (30 s)

El servidor estático no conoce esa ruta, pero tiene **respaldo a `index.html`**: devuelve la app y Angular decide qué pintar. Sin el respaldo, la persona vería el 404 del servidor (nivel 11).

## 2. Angular arranca (30 s)

`index.html` → `main.ts` → `App`. En `app.config.ts`:

- `provideRouter(routes, withComponentInputBinding())` activa el router y entrega parámetros y datos como **inputs**.
- `provideHttpClient()` permite pedir los JSON.

## 3. El router busca la ruta (45 s)

Recorre `app.routes.ts` en orden y **la primera que coincide gana**. Encuentra `refugios/:id` con `id = refugio-roca-alta`. El comodín `**` está al final, así que solo atrapa lo desconocido (niveles 5 y 6).

## 4. Guards y resolver (60 s)

- `refugioResolver` pide `/datos/refugios.json` **antes** de pintar. Si el id no existe, devuelve un `RedirectCommand` a `/no-encontrada`. Demo: `/refugios/refugio-fantasma` (nivel 9).
- Comparación con los guards: `/admin` usa `canActivate` y sin sesión manda a `/login?volver=%2Fadmin`; `/mapa-3d` usa `canMatch` y sin beta la ruta «no existe» (nivel 8).

## 5. Rutas hijas y carga diferida (60 s)

`DetalleRefugio` se pinta en el outlet de `App` y la hija `reservar` en **su propio** `<router-outlet />`. `reservar` usa `loadComponent`: su archivo (1,39 kB) y el de Signal Forms (14,28 kB) solo se descargan ahora. Evidencia: tabla de `ng build` en `NOTAS-DE-VERSION.md` (niveles 7 y 11).

## 6. Se pinta la página (45 s)

- El refugio llega como `input` heredado del resolver.
- El formulario valida con `required`, `email` y `max(() => capacidad)`, y muestra los errores solo después de tocar el campo (nivel 10).
- `title: 'Reservar refugio'` cambia el texto de la pestaña del navegador (WCAG 2.4.2).

## 7. Al salir (30 s)

Si la persona escribió algo y pulsa «Información», el `cambiosGuard` genérico (`CanDeactivateFn<ConCambios>`) pregunta antes de perder los cambios.

## Cierre: evidencia (30 s)

136 pruebas en verde (`ng test --watch=false`), 79,75 kB de paquete inicial y los enlaces directos comprobados sobre el build de producción.
