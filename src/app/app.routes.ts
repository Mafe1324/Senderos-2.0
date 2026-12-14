import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { ListaSenderos } from './paginas/lista-senderos/lista-senderos';
import { MisFavoritos } from './paginas/mis-favoritos/mis-favoritos';
import { NoEncontrada } from './paginas/no-encontrada/no-encontrada';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Senderos · Inicio' },
  { path: 'senderos', component: ListaSenderos, title: 'Todos los senderos' },
  { path: 'favoritos', component: MisFavoritos, title: 'Mis favoritos' },
  { path: 'inicio', redirectTo: '', pathMatch: 'full' },
  // El comodín siempre al final: la primera ruta que coincide gana.
  { path: '**', component: NoEncontrada, title: 'Página no encontrada' },
];
