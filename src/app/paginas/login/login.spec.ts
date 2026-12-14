import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Login } from './login';
import { Sesion } from '../../servicios/sesion';

describe('Login', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('inicia la sesión y va a /admin si no hay a dónde volver', async () => {
    const espia = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    const fixture = TestBed.createComponent(Login);
    await fixture.whenStable();
    (fixture.nativeElement as HTMLElement).querySelector('button')?.click();
    expect(TestBed.inject(Sesion).activa()).toBe(true);
    expect(espia).toHaveBeenCalledWith('/admin');
  });

  it('vuelve a la URL de ?volver=', async () => {
    const espia = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    const fixture = TestBed.createComponent(Login);
    fixture.componentRef.setInput('volver', '/admin/otra');
    await fixture.whenStable();
    (fixture.nativeElement as HTMLElement).querySelector('button')?.click();
    expect(espia).toHaveBeenCalledWith('/admin/otra');
  });
});
