import { Component, inject } from '@angular/core';
import { TarjetaSendero } from '../../componentes/tarjeta-sendero/tarjeta-sendero';
import { Catalogo } from '../../servicios/catalogo';
import { Favoritos } from '../../servicios/favoritos';

@Component({
  selector: 'app-lista-senderos',
  imports: [TarjetaSendero],
  templateUrl: './lista-senderos.html',
  styleUrl: './lista-senderos.css',
})
export class ListaSenderos {
  protected readonly catalogo = inject(Catalogo);
  protected readonly favoritos = inject(Favoritos);
}
