import { Routes } from '@angular/router';
import { Panel } from './panel/panel';

// Rutas de la zona de guías. Se exportan por defecto para usar loadChildren directo.
const adminRoutes: Routes = [{ path: '', component: Panel, title: 'Panel de guías' }];
export default adminRoutes;
