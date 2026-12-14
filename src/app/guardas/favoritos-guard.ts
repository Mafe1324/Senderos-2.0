import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Favoritos } from '../servicios/favoritos';

// Decisión de experiencia, no de seguridad: sin favoritos no tiene sentido la página.
export const favoritosGuard: CanActivateFn = () => {
  const favoritos = inject(Favoritos);
  const router = inject(Router);

  if (favoritos.total() > 0) {
    return true;
  }
  // La consulta ?aviso= le dice a la lista qué mensaje mostrar.
  return router.createUrlTree(['/senderos'], { queryParams: { aviso: 'sin-favoritos' } });
};
