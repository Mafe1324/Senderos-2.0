import { CanDeactivateFn } from '@angular/router';
import { Planear } from '../paginas/detalle-sendero/planear/planear';

// Se ejecuta al intentar SALIR de la ruta: recibe la instancia del componente.
export const cambiosGuard: CanDeactivateFn<Planear> = (component) => {
  return component.tieneCambios()
    ? confirm('Tienes cambios sin guardar. ¿Seguro que quieres salir?')
    : true;
};
