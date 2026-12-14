import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SENDEROS } from './datos/senderos';
import { REFUGIOS } from './datos/refugios';
import { Inicio } from './paginas/inicio/inicio';

@Component({
  imports: [RouterOutlet, Inicio],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly titulo = signal('Senderos');
  protected readonly total = SENDEROS.length;
  protected readonly totalRefugios = REFUGIOS.length;
  protected readonly club = signal('Club de Montaña Cumbre');
  protected readonly anio = signal(2026);
}