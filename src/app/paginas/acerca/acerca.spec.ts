import { TestBed } from '@angular/core/testing';
import { Acerca } from './acerca';

describe('Acerca', () => {
  it('presenta al club', async () => {
    await TestBed.configureTestingModule({ imports: [Acerca] }).compileComponents();
    const fixture = TestBed.createComponent(Acerca);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('h2')?.textContent).toContain('Acerca del club');
  });
});
