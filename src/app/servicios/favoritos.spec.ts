import { TestBed } from '@angular/core/testing';
import { Favoritos } from './favoritos';

describe('Favoritos', () => {
  let favoritos: Favoritos;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    favoritos = TestBed.inject(Favoritos);
  });

  it('agrega y quita un sendero', () => {
    favoritos.alternar('laguna-condor');
    expect(favoritos.total()).toBe(1);
    favoritos.alternar('laguna-condor');
    expect(favoritos.esFavorito('laguna-condor')).toBe(false);
  });

  it('expone la lista en el orden en que se guardó', () => {
    favoritos.alternar('canon-viento');
    favoritos.alternar('cascada-escondida');
    expect(favoritos.lista()).toEqual(['canon-viento', 'cascada-escondida']);
  });
});
