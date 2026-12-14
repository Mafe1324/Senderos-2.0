import { TestBed } from '@angular/core/testing';
import { Recientes } from './recientes';

describe('Recientes', () => {
  let recientes: Recientes;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    recientes = TestBed.inject(Recientes);
  });

  it('guarda los 3 últimos sin repetir', () => {
    ['a', 'b', 'c', 'a', 'd'].forEach((id) => recientes.visitar(id));
    expect(recientes.lista()).toEqual(['d', 'a', 'c']);
  });

  it('hay es falso al empezar y verdadero tras una visita', () => {
    expect(recientes.hay()).toBe(false);
    recientes.visitar('laguna-condor');
    expect(recientes.hay()).toBe(true);
  });

  it('limpiar vacía la lista', () => {
    recientes.visitar('a');
    recientes.limpiar();
    expect(recientes.lista()).toEqual([]);
    expect(recientes.hay()).toBe(false);
  });
});
