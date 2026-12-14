import { TestBed } from '@angular/core/testing';
import { ListaSenderos } from './lista-senderos';

describe('ListaSenderos', () => {
  it('pinta los 4 senderos', async () => {
    await TestBed.configureTestingModule({ imports: [ListaSenderos] }).compileComponents();
    const fixture = TestBed.createComponent(ListaSenderos);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('app-tarjeta-sendero').length).toBe(4);
  });
});
