import { CanDeactivateFn } from '@angular/router';

// Cualquier página que pueda tener cambios sin guardar.
export interface ConCambios {
  tieneCambios(): boolean;
}

// Guard genérico: el tipo es la interfaz, no un componente concreto.
// Sirve para Planear, Contacto y cualquier formulario futuro.
export const cambiosGuard: CanDeactivateFn<ConCambios> = (component) => {
  return component.tieneCambios()
    ? confirm('Tienes cambios sin guardar. ¿Seguro que quieres salir?')
    : true;
};
