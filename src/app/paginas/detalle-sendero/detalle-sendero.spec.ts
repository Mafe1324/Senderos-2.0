import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { DetalleSendero } from './detalle-sendero';

describe('DetalleSendero', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalleSendero],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('muestra el sendero del id recibido', async () => {
    const fixture = TestBed.createComponent(DetalleSendero);
    fixture.componentRef.setInput('id', 'laguna-condor');
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('h2')?.textContent).toContain('Laguna del Cóndor');
  });

  it('avisa si el id no existe', async () => {
    const fixture = TestBed.createComponent(DetalleSendero);
    fixture.componentRef.setInput('id', 'volcan');
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('No encontramos el sendero «volcan»');
  });

  it('«Ver senderos parecidos» navega con la dificultad en la consulta', async () => {
    const router = TestBed.inject(Router);
    const espia = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    const fixture = TestBed.createComponent(DetalleSendero);
    fixture.componentRef.setInput('id', 'canon-viento');
    await fixture.whenStable();
    (fixture.nativeElement as HTMLElement).querySelector('button')?.click();
    expect(espia).toHaveBeenCalledWith(['/senderos'], { queryParams: { dificultad: 'alta' } });
  });

  it('«Volver a la lista» navega con el orden por distancia', async () => {
    const router = TestBed.inject(Router);
    const espia = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    const fixture = TestBed.createComponent(DetalleSendero);
    fixture.componentRef.setInput('id', 'canon-viento');
    await fixture.whenStable();
    const botones = (fixture.nativeElement as HTMLElement).querySelectorAll('button');
    botones[1].click();
    expect(espia).toHaveBeenCalledWith(['/senderos'], { queryParams: { orden: 'distancia' } });
  });
});
