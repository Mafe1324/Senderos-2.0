import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { Router, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { Sesion } from './servicios/sesion';
import { Favoritos } from './servicios/favoritos';
import { proveerServidorFalso } from './pruebas/servidor-falso';

// Navega como lo haría la persona y devuelve la página que aparece en el outlet.
async function abrir(url: string): Promise<HTMLElement> {
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl(url);
  // Espera a que lleguen los datos HTTP que pide la página.
  await harness.fixture.whenStable();
  return harness.routeNativeElement as HTMLElement;
}

async function visitar(url: string): Promise<string> {
  return (await abrir(url)).textContent ?? '';
}

describe('Rutas de Senderos', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding()), proveerServidorFalso()],
    });
  });

  it('/ muestra Inicio', async () => {
    expect(await visitar('/')).toContain('Senderos destacados');
  });

  it('/senderos muestra la lista', async () => {
    expect(await visitar('/senderos')).toContain('Todos los senderos');
  });

  it('abre el detalle con el :id de la URL', async () => {
    const pagina = await abrir('/senderos/canon-viento');
    expect(pagina.querySelector('h2')?.textContent).toContain('Cañón del Viento');
  });

  it('elige la pestaña Resumen por defecto', async () => {
    const pagina = await abrir('/senderos/canon-viento');
    expect(TestBed.inject(Router).url).toBe('/senderos/canon-viento/resumen');
    expect(pagina.textContent).toContain('paredes rojizas');
  });

  it('carga las opiniones de forma diferida', async () => {
    expect(await visitar('/senderos/canon-viento/opiniones')).toContain(
      'Opiniones sobre «canon-viento»',
    );
  });

  it('carga la pestaña Mapa de forma diferida', async () => {
    expect(await visitar('/senderos/canon-viento/mapa')).toContain('Mapa de Cañón del Viento');
  });

  it('el enlace de la pestaña Mapa es relativo al detalle', async () => {
    const pagina = await abrir('/senderos/canon-viento');
    const hrefs = Array.from(pagina.querySelectorAll('.pestanas a')).map((a) =>
      a.getAttribute('href'),
    );
    expect(hrefs).toContain('/senderos/canon-viento/mapa');
  });

  it('carga la pestaña Fotos de forma diferida, con su título', async () => {
    const pagina = await abrir('/senderos/laguna-condor/fotos');
    expect(pagina.querySelector('h3')?.textContent).toContain('Fotos de Laguna del Cóndor');
    expect(TestBed.inject(Title).getTitle()).toBe('Fotos del sendero');
  });

  it('/admin carga el panel de guías de forma diferida (con sesión)', async () => {
    TestBed.inject(Sesion).iniciar('Lucía');
    expect(await visitar('/admin')).toContain('Panel de guías');
  });

  it('un :id desconocido termina en la página no encontrada (resolver)', async () => {
    expect(await visitar('/senderos/volcan')).toContain('Este sendero no existe');
    expect(TestBed.inject(Router).url).toBe('/no-encontrada');
  });

  it('filtra la lista con ?dificultad=baja', async () => {
    const pagina = await abrir('/senderos?dificultad=baja');
    expect(pagina.querySelectorAll('app-tarjeta-sendero').length).toBe(1);
  });

  it('/senderos?orden=distancia pone primero la Cascada Escondida', async () => {
    const pagina = await abrir('/senderos?orden=distancia');
    expect(pagina.querySelector('app-tarjeta-sendero h3')?.textContent).toContain(
      'Cascada Escondida',
    );
  });

  it('el enlace de orden conserva la dificultad de la URL', async () => {
    const pagina = await abrir('/senderos?dificultad=media');
    const enlace = pagina.querySelector('nav[aria-label="Ordenar"] a:last-child');
    expect(enlace?.getAttribute('href')).toBe('/senderos?dificultad=media&orden=distancia');
  });

  it('/regiones/valle-verde muestra 2 tarjetas', async () => {
    const pagina = await abrir('/regiones/valle-verde');
    expect(pagina.querySelectorAll('app-tarjeta-sendero').length).toBe(2);
  });

  it('/favoritos muestra Mis favoritos (con un favorito guardado)', async () => {
    TestBed.inject(Favoritos).alternar('laguna-condor');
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

  it('con cambios en Contacto, si la persona no confirma, se queda en la página', async () => {
    const confirmar = vi.spyOn(window, 'confirm').mockReturnValue(false);
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/contacto');
    const input = harness.routeNativeElement!.querySelector('input') as HTMLInputElement;
    input.value = 'Camilo';
    input.dispatchEvent(new Event('input'));
    await harness.navigateByUrl('/guia');
    expect(confirmar).toHaveBeenCalled();
    expect(TestBed.inject(Router).url).toBe('/contacto');
    confirmar.mockRestore();
  });

  it('con cambios en Planear, el guard también pregunta', async () => {
    const confirmar = vi.spyOn(window, 'confirm').mockReturnValue(false);
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/senderos/canon-viento/planear');
    const input = harness.routeNativeElement!.querySelector('input') as HTMLInputElement;
    input.value = 'Lucía';
    input.dispatchEvent(new Event('input'));
    await harness.navigateByUrl('/senderos/canon-viento/resumen');
    expect(confirmar).toHaveBeenCalled();
    expect(TestBed.inject(Router).url).toBe('/senderos/canon-viento/planear');
    confirmar.mockRestore();
  });

  it('/refugios muestra la lista de refugios', async () => {
    const pagina = await abrir('/refugios');
    expect(pagina.querySelectorAll('app-tarjeta-refugio').length).toBe(2);
    expect(TestBed.inject(Title).getTitle()).toBe('Refugios de montaña');
  });

  it('/refugios/:id abre la pestaña Información por defecto', async () => {
    const pagina = await abrir('/refugios/refugio-roca-alta');
    expect(TestBed.inject(Router).url).toBe('/refugios/refugio-roca-alta/info');
    expect(pagina.textContent).toContain('Capacidad: 12 personas · Con agua');
  });

  it('«Reservar» en la lista de refugios abre la pestaña diferida de reserva', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/refugios');
    await harness.fixture.whenStable();
    harness.routeNativeElement?.querySelector<HTMLButtonElement>('app-tarjeta-refugio button')?.click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/refugios/refugio-roca-alta/reservar');
    expect(harness.routeNativeElement?.textContent).toContain('Reservar en Refugio Roca Alta');
    expect(TestBed.inject(Title).getTitle()).toBe('Reservar refugio');
  });

  it('con cambios en la reserva, el guard genérico pregunta antes de salir', async () => {
    const confirmar = vi.spyOn(window, 'confirm').mockReturnValue(false);
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/refugios/refugio-roca-alta/reservar');
    const input = harness.routeNativeElement!.querySelector('input') as HTMLInputElement;
    input.value = 'Lucía';
    input.dispatchEvent(new Event('input'));
    await harness.navigateByUrl('/refugios/refugio-roca-alta/info');
    expect(confirmar).toHaveBeenCalled();
    expect(TestBed.inject(Router).url).toBe('/refugios/refugio-roca-alta/reservar');
    confirmar.mockRestore();
  });

  it('una URL desconocida muestra la 404', async () => {
    expect(await visitar('/no-existe')).toContain('Este sendero no existe');
  });
});
