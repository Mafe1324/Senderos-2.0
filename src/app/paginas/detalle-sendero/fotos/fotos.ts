import { Component, computed, input } from '@angular/core';
import { Sendero } from '../../../modelos/sendero';

interface Foto {
  src: string;
  alt: string;
}

// Marcador de posición: un SVG con el texto de la etapa, mientras no haya fotos reales.
function marcador(texto: string): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160">` +
    `<rect width="100%" height="100%" fill="#d7f5df"/>` +
    `<text x="50%" y="50%" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#1f6f3a">${texto}</text>` +
    `</svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

@Component({
  selector: 'app-fotos',
  imports: [],
  templateUrl: './fotos.html',
  styleUrl: './fotos.css',
})
export default class Fotos {
  // Heredado del resolver del detalle.
  readonly sendero = input.required<Sendero>();

  protected readonly fotos = computed<Foto[]>(() => {
    const nombre = this.sendero().nombre;
    return [
      { src: marcador('Inicio'), alt: `Inicio del sendero ${nombre}` },
      { src: marcador('Mitad del camino'), alt: `Mitad del camino en ${nombre}` },
      { src: marcador('Llegada'), alt: `Punto de llegada de ${nombre}` },
    ];
  });
}
