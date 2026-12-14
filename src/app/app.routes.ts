import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { ListaSenderos } from './paginas/lista-senderos/lista-senderos';
import { MisFavoritos } from './paginas/mis-favoritos/mis-favoritos';
import { NoEncontrada } from './paginas/no-encontrada/no-encontrada';
import { Acerca } from './paginas/acerca/acerca';
import { GuiaSeguridad } from './paginas/guia-seguridad/guia-seguridad';
import { DetalleSendero } from './paginas/detalle-sendero/detalle-sendero';
import { Resumen } from './paginas/detalle-sendero/resumen/resumen';
import { Login } from './paginas/login/login';
import { sesionGuard } from './guardas/sesion-guard';
import { favoritosGuard } from './guardas/favoritos-guard';
import { betaGuard } from './guardas/beta-guard';
import { Mapa3d } from './paginas/mapa3d/mapa3d';
import { senderoResolver } from './resolvers/sendero-resolver';
import { cambiosGuard } from './guardas/cambios-guard';
import { ListaRefugios } from './paginas/lista-refugios/lista-refugios';
import { DetalleRefugio } from './paginas/detalle-refugio/detalle-refugio';
import { InfoRefugio } from './paginas/detalle-refugio/info-refugio/info-refugio';
import { refugioResolver } from './resolvers/refugio-resolver';
import { PorRegion } from './paginas/por-region/por-region';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Senderos · Inicio' },
  { path: 'senderos', component: ListaSenderos, title: 'Todos los senderos' },
  {
    path: 'senderos/:id',
    component: DetalleSendero,
    title: 'Detalle del sendero',
    // La clave «sendero» será el nombre del input en el detalle (y en sus hijas).
    resolve: { sendero: senderoResolver },
    // Las hijas se pintan en el <router-outlet /> del detalle.
    children: [
      { path: '', redirectTo: 'resumen', pathMatch: 'full' },
      { path: 'resumen', component: Resumen },
      // canDeactivate: pregunta antes de salir si hay cambios sin guardar.
      {
        path: 'planear',
        // Diferida: Planear usa export con nombre, por eso se elige la clase con .then().
        loadComponent: () =>
          import('./paginas/detalle-sendero/planear/planear').then((m) => m.Planear),
        canDeactivate: [cambiosGuard],
      },
      // Diferidas: el archivo se descarga solo al abrir la pestaña.
      { path: 'mapa', loadComponent: () => import('./paginas/detalle-sendero/mapa/mapa') },
      {
        path: 'fotos',
        title: 'Fotos del sendero',
        loadComponent: () => import('./paginas/detalle-sendero/fotos/fotos'),
      },
      {
        path: 'opiniones',
        loadComponent: () => import('./paginas/detalle-sendero/opiniones/opiniones'),
      },
    ],
  },
  { path: 'regiones/:region', component: PorRegion, title: 'Senderos por región' },
  { path: 'refugios', component: ListaRefugios, title: 'Refugios de montaña' },
  {
    path: 'refugios/:id',
    component: DetalleRefugio,
    title: 'Detalle del refugio',
    resolve: { refugio: refugioResolver },
    children: [
      { path: '', redirectTo: 'info', pathMatch: 'full' },
      { path: 'info', component: InfoRefugio },
      // Hija diferida con formulario: solo se descarga si alguien va a reservar.
      {
        path: 'reservar',
        title: 'Reservar refugio',
        loadComponent: () => import('./paginas/detalle-refugio/reservar/reservar'),
        canDeactivate: [cambiosGuard],
      },
    ],
  },
  {
    path: 'favoritos',
    component: MisFavoritos,
    title: 'Mis favoritos',
    canActivate: [favoritosGuard],
  },
  { path: 'acerca', component: Acerca, title: 'Acerca del club' },
  { path: 'guia', component: GuiaSeguridad, title: 'Guía de seguridad' },
  {
    path: 'contacto',
    // Diferida: así Signal Forms sale del paquete inicial (solo lo usan Planear y Contacto).
    loadComponent: () => import('./paginas/contacto/contacto').then((m) => m.Contacto),
    title: 'Contacto del club',
    canDeactivate: [cambiosGuard], // el mismo guard genérico que Planear
  },
  { path: 'login', component: Login, title: 'Acceso para guías' },
  // Toda la zona de guías llega en un archivo aparte, y solo con sesión.
  {
    path: 'admin',
    canActivate: [sesionGuard],
    loadChildren: () => import('./admin/admin.routes'),
  },
  // Función beta: sin la beta activa, la ruta "no existe" y se llega a la 404.
  { path: 'mapa-3d', component: Mapa3d, title: 'Mapa en 3D (beta)', canMatch: [betaGuard] },
  { path: 'inicio', redirectTo: '', pathMatch: 'full' },
  { path: 'club', redirectTo: 'acerca', pathMatch: 'full' },
  { path: 'ayuda', redirectTo: 'guia', pathMatch: 'full' },
  // El comodín siempre al final: la primera ruta que coincide gana.
  { path: '**', component: NoEncontrada, title: 'Página no encontrada' },
];
