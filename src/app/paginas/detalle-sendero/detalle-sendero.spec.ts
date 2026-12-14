import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { DetalleSendero } from './detalle-sendero';
import { SENDEROS } from '../../datos/senderos';

describe('DetalleSendero', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalleSendero],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  // Hace el papel del resolver: entrega el sendero ya listo.
  async function crear(id: string) {
    const fixture = TestBed.createComponent(DetalleSendero);
    fixture.componentRef.setInput('sendero', SENDEROS.find((s) => s.id === id));
    await fixture.whenStable();
    return fixture;
  }

  it('muestra el sendero recibido', async () => {
    const fixture = await crear('laguna-condor');
    expect(fixture.nativeElement.querySelector('h2')?.textContent).toContain('Laguna del Cóndor');
  });

  it('«Ver senderos parecidos» navega con la dificultad en la consulta', async () => {
    const espia = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    const fixture = await crear('canon-viento');
    (fixture.nativeElement as HTMLElement).querySelectorAll('button')[0].click();
    expect(espia).toHaveBeenCalledWith(['/senderos'], { queryParams: { dificultad: 'alta' } });
  });

  it('«Volver a la lista» navega con el orden por distancia', async () => {
    const espia = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    const fixture = await crear('canon-viento');
    (fixture.nativeElement as HTMLElement).querySelectorAll('button')[1].click();
    expect(espia).toHaveBeenCalledWith(['/senderos'], { queryParams: { orden: 'distancia' } });
  });
});
