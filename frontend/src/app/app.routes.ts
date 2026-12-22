import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Formulario } from './formulario/formulario';
import { Lista } from './lista/lista';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'dashboard', component: Dashboard },
  { path: 'formulario', component: Formulario },
  { path: 'lista', component: Lista },
  { path: '**', redirectTo: '' }
];