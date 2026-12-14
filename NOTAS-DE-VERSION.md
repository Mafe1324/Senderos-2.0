# Senderos 2.0 · Notas de versión

**Club de Montaña Cumbre · 2026** · Equipo: Mafe y Camilo

## Novedades de la 2.0: los refugios de montaña

- **`/refugios`**: lista de refugios servida como JSON desde `public/datos/refugios.json`, con estados *cargando* y *error* y filtro **Con agua** guardado en la URL (`?agua=si`).
- **`/refugios/:id`**: detalle con **resolver**. El refugio llega antes de pintar la página y, si no existe, se redirige a la página no encontrada. Tiene dos pestañas:
  - **Información**: capacidad, agua, servicios y enlace a su sendero.
  - **Reservar** (**carga diferida**): formulario con Signal Forms. Limita las personas a la capacidad de cada refugio y pregunta antes de salir si hay cambios sin guardar.
- El botón **Reservar** de cada tarjeta lleva directo a la pestaña de reserva de ese refugio.

## Qué tiene Senderos

- **Portada** con tarjetas de senderos, refugios y la mochila del caminante.
- **Lista de senderos** con filtro por dificultad y orden en la URL; **páginas por región**; **Mis favoritos**.
- **Detalle de sendero** con pestañas Resumen (con refugios cercanos), Mapa, Fotos, Opiniones y Planear.
- **Acerca del club**, **Guía de seguridad** (`/guia` o `/ayuda`) y **Contacto**.
- **Zona de guías** (`/admin`) con inicio de sesión y **función beta** (`/mapa-3d`) con `canMatch`.

## Cómo se comprobó

| Revisión | Resultado |
|---|---|
| `ng test --watch=false` | **136 pruebas en verde** en 45 archivos |
| `ng build` · Initial total | **79,75 kB** transferidos (302,82 kB sin comprimir) |
| Build servido con respaldo a `index.html`, abierto en Edge sin interfaz | Los enlaces directos abren la página correcta |

Enlaces directos comprobados sobre el build de producción:

| URL | Resultado |
|---|---|
| `/refugios` | Lista de los 2 refugios |
| `/refugios/refugio-roca-alta/reservar` | Pestaña de reserva (título «Reservar refugio») |
| `/refugios/refugio-fantasma` | El resolver redirige a la página no encontrada |
| `/senderos/canon-viento` | Detalle del sendero en la pestaña Resumen |
| `/admin` sin sesión | Acceso para guías (login) |
| `/mapa-3d` sin beta | Página no encontrada de la app |

### Paquete final (`ng build`)

| Archivo | Sin comprimir | Transferencia |
|---|---|---|
| **Initial total** (main) | 302,82 kB | **79,75 kB** |
| Chunk compartido (Signal Forms) | 56,17 kB | 14,28 kB ← el más pesado |
| opiniones | 4,32 kB | 1,59 kB |
| reservar | 3,90 kB | 1,39 kB |
| planear | 3,15 kB | 1,24 kB |
| contacto | 2,97 kB | 1,15 kB |
| fotos | 1,48 kB | 785 B |
| mapa | 506 B | 506 B |
| admin-routes | 491 B | 491 B |

### Decisión de carga diferida

| Paso | Initial total (transferencia) | Cambio |
|---|---|---|
| Nivel 10 (todo anticipado) | 93,35 kB | — |
| Planear diferida | 92,92 kB | −0,43 kB |
| Contacto también diferida | 79,26 kB | −13,66 kB |
| 2.0 con refugios y reserva diferida | 79,75 kB | +0,49 kB |

Diferir solo Planear casi no ayudó, porque Contacto también usaba Signal Forms y seguía en el paquete inicial. Al diferir todos los formularios, Signal Forms quedó en un archivo compartido que solo se descarga al abrir Planear, Contacto, Opiniones o Reservar. La 2.0 agregó dos páginas y solo sumó 0,49 kB a la primera visita.

## Para publicar

Publicar `dist/senderos/browser/` en un servidor estático **con respaldo a `index.html`**. Sin él, los enlaces directos dan 404.

> Los guards solo mejoran la experiencia. Cuando exista un servidor real, la autorización de la zona de guías, las reservas y los formularios deben validarse también en el servidor.
