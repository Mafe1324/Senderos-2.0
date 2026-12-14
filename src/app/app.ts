import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SENDEROS } from './datos/senderos';
import { REFUGIOS } from './datos/refugios';
import { Favoritos } from './servicios/favoritos';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly titulo = signal('Senderos');
  protected readonly total = SENDEROS.length;
  protected readonly totalRefugios = REFUGIOS.length;
  protected readonly favoritos = inject(Favoritos);
  protected readonly club = signal('Club de Montaña Cumbre');
  protected readonly anio = signal(2026);
}
