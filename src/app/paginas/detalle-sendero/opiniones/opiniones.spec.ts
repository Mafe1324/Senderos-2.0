import { TestBed } from '@angular/core/testing';
import Opiniones from './opiniones';

describe('Opiniones', () => {
  it('lista las opiniones del sendero', async () => {
    await TestBed.configureTestingModule({ imports: [Opiniones] }).compileComponents();
    const fixture = TestBed.createComponent(Opiniones);
    fixture.componentRef.setInput('id', 'laguna-condor');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h3')?.textContent).toContain('Opiniones sobre «laguna-condor»');
    expect(el.querySelectorAll('li').length).toBe(2);
  });
});
