import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TarjetaRefugio } from './tarjeta-refugio';
import { REFUGIOS } from '../../datos/refugios';

describe('TarjetaRefugio', () => {
  let fixture: ComponentFixture<TarjetaRefugio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaRefugio],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(TarjetaRefugio);
  });

  it('muestra el nombre del refugio', async () => {
    fixture.componentRef.setInput('refugio', REFUGIOS[0]);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h3')?.textContent).toContain('Refugio Roca Alta');
    expect(el.textContent).toContain('Con agua');
  });

  it('muestra «Sin servicios» si la lista está vacía y oculta el agua', async () => {
    fixture.componentRef.setInput('refugio', { ...REFUGIOS[1], servicios: [] });
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Sin servicios');
    expect(el.textContent).not.toContain('Con agua');
  });

  it('emite el id al pulsar «Reservar»', async () => {
    fixture.componentRef.setInput('refugio', REFUGIOS[1]);
    await fixture.whenStable();
    let emitido = '';
    fixture.componentInstance.reservar.subscribe((id) => (emitido = id));
    (fixture.nativeElement as HTMLElement).querySelector('button')?.click();
    expect(emitido).toBe('refugio-frailejon');
  });
});
