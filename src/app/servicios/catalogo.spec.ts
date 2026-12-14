import { TestBed } from '@angular/core/testing';
import { Catalogo } from './catalogo';

describe('Catalogo', () => {
  let catalogo: Catalogo;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    catalogo = TestBed.inject(Catalogo);
  });

  it('arranca con los 4 senderos', () => {
    expect(catalogo.total()).toBe(4);
  });

  it('filtra por dificultad', () => {
    const medias = catalogo.porDificultad('media').map((s) => s.id);
    expect(medias).toEqual(['laguna-condor', 'mirador-niebla']);
  });

  it('busca por id y devuelve undefined si no existe', () => {
    expect(catalogo.buscar('canon-viento')?.nombre).toBe('Cañón del Viento');
    expect(catalogo.buscar('volcan')).toBeUndefined();
  });
});
