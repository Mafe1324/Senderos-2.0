import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PorRegion } from './por-region';
import { proveerServidorFalso } from '../../pruebas/servidor-falso';

describe('PorRegion', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PorRegion],
      providers: [provideRouter([]), proveerServidorFalso()],
    }).compileComponents();
  });

  async function tarjetas(region: string): Promise<number> {
    const fixture = TestBed.createComponent(PorRegion);
    fixture.componentRef.setInput('region', region);
    await fixture.whenStable();
    return (fixture.nativeElement as HTMLElement).querySelectorAll('app-tarjeta-sendero').length;
  }

  it('valle-verde tiene 2 senderos', async () => {
    expect(await tarjetas('valle-verde')).toBe(2);
  });

  it('sierra-roja tiene 1 sendero', async () => {
    expect(await tarjetas('sierra-roja')).toBe(1);
  });

  it('paramo-alto funciona aunque la región tenga tilde', async () => {
    expect(await tarjetas('paramo-alto')).toBe(1);
  });

  it('una región desconocida muestra el mensaje', async () => {
    const fixture = TestBed.createComponent(PorRegion);
    fixture.componentRef.setInput('region', 'luna');
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('No conocemos senderos en esa región.');
  });
});
