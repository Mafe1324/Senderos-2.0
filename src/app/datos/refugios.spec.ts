import { REFUGIOS } from './refugios';
import { SENDEROS } from './senderos';

describe('REFUGIOS', () => {
  it('cada refugio está ligado a un sendero que existe', () => {
    const ids = SENDEROS.map((sendero) => sendero.id);
    for (const refugio of REFUGIOS) {
      expect(ids).toContain(refugio.senderoId);
    }
  });
});
