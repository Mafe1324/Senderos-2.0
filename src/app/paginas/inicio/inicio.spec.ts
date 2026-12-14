import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Inicio } from './inicio';

describe('Inicio', () => {
  let fixture: ComponentFixture<Inicio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Inicio],
    }).compileComponents();

    fixture = TestBed.createComponent(Inicio);
    await fixture.whenStable();
  });

  it('pinta una tarjeta por sendero', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('app-tarjeta-sendero').length).toBe(4);
  });

  it('pinta los refugios y cuenta las reservas', async () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('app-tarjeta-refugio').length).toBe(2);
    el.querySelector<HTMLButtonElement>('app-tarjeta-refugio button')?.click();
    await fixture.whenStable();
    expect(el.textContent).toContain('Reservas pedidas: 1');
  });

  it('cuenta los favoritos al pulsar «Guardar»', async () => {
    const el = fixture.nativeElement as HTMLElement;
    el.querySelector('button')?.click();
    await fixture.whenStable();
    expect(el.textContent).toContain('Tienes 1 de 4 en favoritos.');
    expect(el.querySelector('button')?.textContent).toContain('★ En favoritos');
  });
});
