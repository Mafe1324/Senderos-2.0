import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { proveerServidorFalso } from './pruebas/servidor-falso';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      // La prueba necesita el router, igual que la app.
      providers: [provideRouter(routes), proveerServidorFalso()],
    }).compileComponents();
  });

  it('crea la app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('muestra el título y el menú', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const html = fixture.nativeElement as HTMLElement;
    expect(html.querySelector('h1')?.textContent).toContain('Senderos');
    expect(html.querySelectorAll('nav a').length).toBe(7);
  });

  it('en /guia solo se resalta el enlace de la guía', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/guia');
    await fixture.whenStable();
    const activos = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('nav a.activo'),
    ).map((a) => a.textContent?.trim());
    expect(activos).toEqual(['Guía de seguridad']);
  });

  it('cuenta senderos y refugios en la cabecera', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const html = fixture.nativeElement as HTMLElement;
    expect(html.querySelector('.conteo')?.textContent).toContain('4 senderos · 2 refugios');
  });

  it('muestra el club en el pie de página', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const html = fixture.nativeElement as HTMLElement;
    expect(html.querySelector('footer')?.textContent).toContain('Club de Montaña Cumbre');
  });
});
