import { TestBed } from '@angular/core/testing';
import { Mochila } from './mochila';

describe('Mochila', () => {
  let mochila: Mochila;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    mochila = TestBed.inject(Mochila);
  });

  it('agregar sube la lista', () => {
    mochila.agregar('Agua');
    mochila.agregar('Linterna');
    expect(mochila.lista().length).toBe(2);
    expect(mochila.faltan()).toBe(2);
  });

  it('marcar baja faltan', () => {
    mochila.agregar('Agua');
    mochila.agregar('Linterna');
    mochila.marcar('Agua');
    expect(mochila.faltan()).toBe(1);
  });

  it('no repite un objeto que ya está', () => {
    mochila.agregar('Agua');
    mochila.agregar('Agua');
    expect(mochila.lista().length).toBe(1);
  });
});
