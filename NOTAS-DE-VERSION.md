# Senderos 1.0 · Notas de versión

**Club de Montaña Cumbre · 2026** · Equipo: Mafe y Camilo

## Qué tiene Senderos

Senderos es la app del club para compartir rutas de montaña seguras (datos de ficción).

- **Portada** con tarjetas de senderos (dificultad, insignia de distancia, favoritos), refugios con reservas y la mochila del caminante.
- **Lista de senderos** con filtro por dificultad y orden (A–Z o más cortos primero) guardados en la URL, para poder compartir el enlace.
- **Detalle de cada sendero** (`/senderos/:id`) con pestañas: Resumen con refugios cercanos, Mapa, Fotos, Opiniones (se pueden publicar) y Planear la salida.
- **Páginas por región**, **Mis favoritos**, **Acerca del club**, **Guía de seguridad** (`/guia`, también `/ayuda`) y **Contacto**.
- **Zona de guías** (`/admin`) protegida con inicio de sesión y una **función beta** (`/mapa-3d`) que solo existe si se activa.
- Los formularios (Planear, Opiniones, Contacto) validan con mensajes claros y **avisan antes de salir** si hay cambios sin guardar.
- Los datos llegan del servidor (`/datos/*.json`) y la app muestra los estados *cargando* y *error*.

## Cómo se comprobó

| Revisión | Resultado |
|---|---|
| `ng test --watch=false` | 121 pruebas en verde en 39 archivos (rutas, guards, resolver, HTTP con éxito y con error 500, formularios) |
| `ng build` · Initial total | **79,26 kB** transferidos (298,43 kB sin comprimir) |
| Enlace directo `/senderos/canon-viento` en el build servido con respaldo a `index.html` | Abre el detalle con la pestaña Resumen |
| URL inexistente `/xyz` | Muestra la página no encontrada de la app, no la del servidor |
| Sendero inexistente `/senderos/volcan` | El resolver redirige a `/no-encontrada` |

### Tamaño del paquete inicial (transferencia estimada)

| Paso | Initial total | Cambio |
|---|---|---|
| Nivel 10 (todo anticipado) | 93,35 kB | — |
| Planear diferida | 92,92 kB | −0,43 kB |
| Contacto también diferida | **79,26 kB** | −13,66 kB |

Diferir solo Planear casi no ayudó, porque Contacto también usa Signal Forms y seguía en el paquete inicial. Al diferir ambas, Signal Forms quedó en un archivo compartido de 14,26 kB que solo se descarga al abrir Planear, Contacto u Opiniones. El ahorro total fue de **−15,1 %**.

## Para publicar

Publicar la carpeta `dist/senderos/browser/` en un servidor estático **con respaldo a `index.html`**. Sin el respaldo, los enlaces directos dan 404.

> Los guards solo mejoran la experiencia. Cuando exista un servidor real, la autorización de la zona de guías y la validación de los formularios deben hacerse también en el servidor.
