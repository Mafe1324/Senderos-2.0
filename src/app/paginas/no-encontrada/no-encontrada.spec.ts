import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NoEncontrada } from './no-encontrada';

describe('NoEncontrada', () => {
  it('explica el error y ofrece volver al inicio', async () => {
    await TestBed.configureTestingModule({
      imports: [NoEncontrada],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(NoEncontrada);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Este sendero no existe');
    expect(el.querySelector('a')?.getAttribute('href')).toBe('/');
  });
});
