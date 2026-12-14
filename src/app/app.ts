import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SENDEROS } from './datos/senderos';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly titulo = signal('Senderos');
  protected readonly total = SENDEROS.length;
  protected readonly club = signal('Club de Montaña Cumbre');
  protected readonly anio = signal(2026);
}