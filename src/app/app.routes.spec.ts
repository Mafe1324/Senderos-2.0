import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';

// Navega como lo haría la persona y revisa qué página aparece en el outlet.
async function visitar(url: string): Promise<string> {
  TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl(url);
  return (harness.routeNativeElement as HTMLElement).textContent ?? '';
}

describe('Rutas de Senderos', () => {
  it('/ muestra Inicio', async () => {
    expect(await visitar('/')).toContain('Senderos destacados');
  });

  it('/senderos muestra la lista', async () => {
    expect(await visitar('/senderos')).toContain('Todos los senderos');
  });

  it('/favoritos muestra Mis favoritos', async () => {
    expect(await visitar('/favoritos')).toContain('Mis favoritos');
  });

  it('/inicio redirige a la portada', async () => {
    expect(await visitar('/inicio')).toContain('Senderos destacados');
  });

  it('/acerca muestra la página del club', async () => {
    expect(await visitar('/acerca')).toContain('Acerca del club');
  });

  it('/club redirige a /acerca', async () => {
    expect(await visitar('/club')).toContain('Acerca del club');
  });

  it('/guia muestra la guía de seguridad', async () => {
    expect(await visitar('/guia')).toContain('Guía de seguridad');
  });

  it('/ayuda redirige a /guia', async () => {
    expect(await visitar('/ayuda')).toContain('Guía de seguridad');
  });

  it('una URL desconocida muestra la 404', async () => {
    expect(await visitar('/no-existe')).toContain('Este sendero no existe');
  });
});
