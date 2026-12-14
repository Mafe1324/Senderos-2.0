import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TarjetaSendero } from './tarjeta-sendero';
import { SENDEROS } from '../../datos/senderos';

describe('TarjetaSendero', () => {
  let fixture: ComponentFixture<TarjetaSendero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaSendero],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaSendero);
    // Hace el papel del padre: entrega el sendero al input obligatorio.
    fixture.componentRef.setInput('sendero', SENDEROS[2]);
    await fixture.whenStable();
  });

  it('muestra el nombre y el chip de dificultad', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h3')?.textContent).toContain('Cañón del Viento');
    expect(el.querySelector('.chip')?.textContent).toContain('Alta');
  });

  it('el nombre enlaza al detalle del sendero', () => {
    const enlace = (fixture.nativeElement as HTMLElement).querySelector('h3 a');
    expect(enlace?.getAttribute('href')).toBe('/senderos/canon-viento');
  });

  it('la región enlaza a su página', () => {
    const enlace = (fixture.nativeElement as HTMLElement).querySelector('a.region');
    expect(enlace?.getAttribute('href')).toBe('/regiones/sierra-roja');
  });

  it('emite el id al pulsar el botón', () => {
    let emitido = '';
    fixture.componentInstance.favorito.subscribe((id) => (emitido = id));
    (fixture.nativeElement as HTMLElement).querySelector('button')?.click();
    expect(emitido).toBe('canon-viento');
  });
});
