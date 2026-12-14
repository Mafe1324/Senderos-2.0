import { inject } from '@angular/core';
import { CanMatchFn } from '@angular/router';
import { Config } from '../servicios/config';

// canMatch: si devuelve false, el router sigue probando las demás rutas
// (y termina en el comodín **), como si esta ruta no existiera.
export const betaGuard: CanMatchFn = () => inject(Config).beta();
