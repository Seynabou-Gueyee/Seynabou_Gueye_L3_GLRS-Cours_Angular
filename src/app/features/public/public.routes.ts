import { Routes } from '@angular/router';
import { AuthComponent } from './auth/auth.component';

export const PUBLIC_ROUTES: Routes = [
  { path: 'auth', component: AuthComponent },
  { path: '', redirectTo: 'auth', pathMatch: 'full' }
];
