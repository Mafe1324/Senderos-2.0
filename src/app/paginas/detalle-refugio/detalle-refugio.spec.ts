import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { DetalleRefugio } from './detalle-refugio';
import { REFUGIOS } from '../../datos/refugios';

describe('DetalleRefugio', () => {
  it('muestra el nombre del refugio recibido y sus pestañas', async () => {
    await TestBed.configureTestingModule({
      imports: [DetalleRefugio],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(DetalleRefugio);
    fixture.componentRef.setInput('refugio', REFUGIOS[1]);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h2')?.textContent).toContain('Refugio El Frailejón');
    expect(el.querySelectorAll('.pestanas a').length).toBeGreaterThan(0);
  });
});
