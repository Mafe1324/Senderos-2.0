import { regionEnUrl } from './region-url';

describe('regionEnUrl', () => {
  it('pasa a minúsculas y cambia espacios por guiones', () => {
    expect(regionEnUrl('Valle Verde')).toBe('valle-verde');
  });

  it('quita las tildes', () => {
    expect(regionEnUrl('Páramo Alto')).toBe('paramo-alto');
  });
});
