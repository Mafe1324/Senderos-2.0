import { TestBed } from '@angular/core/testing';
import { Panel } from './panel';

describe('Panel', () => {
  it('muestra el título del panel', async () => {
    await TestBed.configureTestingModule({ imports: [Panel] }).compileComponents();
    const fixture = TestBed.createComponent(Panel);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('h2')?.textContent).toContain('Panel de guías');
  });
});
