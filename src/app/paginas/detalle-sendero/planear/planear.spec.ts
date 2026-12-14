import { TestBed } from '@angular/core/testing';
import { Planear } from './planear';
import { Salidas } from '../../../servicios/salidas';

describe('Planear', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Planear] }).compileComponents();
  });

  function crear() {
    const fixture = TestBed.createComponent(Planear);
    fixture.componentRef.setInput('id', 'canon-viento');
    fixture.detectChanges();
    return fixture;
  }

  function escribir(input: HTMLInputElement, valor: string): void {
    input.value = valor;
    input.dispatchEvent(new Event('input'));
  }

  it('agenda la salida con datos válidos', async () => {
    const fixture = crear();
    const [responsable, correo, personas] = fixture.nativeElement.querySelectorAll('input');
    escribir(responsable, 'Lucía');
    escribir(correo, 'lucia@club.test');
    escribir(personas, '4');
    expect(fixture.componentInstance.tieneCambios()).toBe(true);

    fixture.nativeElement.querySelector('button').click();
    await fixture.whenStable();
    expect(TestBed.inject(Salidas).lista()[0]).toEqual({
      senderoId: 'canon-viento',
      responsable: 'Lucía',
      correo: 'lucia@club.test',
      personas: 4,
    });
    // reset: ya no hay cambios, el guard dejará salir.
    expect(fixture.componentInstance.tieneCambios()).toBe(false);
    expect(fixture.nativeElement.textContent).toContain('¡Salida agendada!');
  });

  it('vacío no agenda nada y muestra los errores', async () => {
    const fixture = crear();
    fixture.nativeElement.querySelector('button').click();
    await fixture.whenStable();
    expect(TestBed.inject(Salidas).lista().length).toBe(0);
    const texto = fixture.nativeElement.textContent as string;
    expect(texto).toContain('Escribe quién organiza la salida');
    expect(texto).toContain('El correo es obligatorio');
  });

  it('rechaza un correo inválido y más de 12 personas', async () => {
    const fixture = crear();
    const [responsable, correo, personas] = fixture.nativeElement.querySelectorAll('input');
    escribir(responsable, 'Lucía');
    escribir(correo, 'lucia-sin-arroba');
    escribir(personas, '20');
    fixture.nativeElement.querySelector('button').click();
    await fixture.whenStable();
    const texto = fixture.nativeElement.textContent as string;
    expect(texto).toContain('Ese correo no es válido');
    expect(texto).toContain('El grupo máximo es de 12 personas');
    expect(TestBed.inject(Salidas).lista().length).toBe(0);
  });
});
