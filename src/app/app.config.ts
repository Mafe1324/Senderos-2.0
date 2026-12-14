import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // withComponentInputBinding: parámetros y consultas de la URL llegan como inputs.
    provideRouter(routes, withComponentInputBinding()),
    // HttpClient (usa fetch por defecto) para httpResource y el resolver.
    provideHttpClient(),
  ]
};
