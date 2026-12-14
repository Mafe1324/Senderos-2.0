import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { InfoRefugio } from './info-refugio';
import { REFUGIOS } from '../../../datos/refugios';

describe('InfoRefugio', () => {
  it('muestra capacidad, agua, servicios y enlaza a su sendero', async () => {
    await TestBed.configureTestingModule({
      imports: [InfoRefugio],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(InfoRefugio);
    fixture.componentRef.setInput('refugio', REFUGIOS[1]);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Capacidad: 6 personas · Sin agua');
    expect(el.querySelectorAll('li').length).toBe(1);
    expect(el.querySelector('a')?.getAttribute('href')).toBe('/senderos/laguna-condor');
  });
});
