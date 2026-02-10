import { Routes } from '@angular/router';
import { PRIVATE_ROUTES } from './features/private/private.routes';
import { PUBLIC_ROUTES } from './features/public/public.routes';
import { isConnectGuard } from './core/guards/is-connect.guard';
import { isConnectChildGuard } from './core/guards/is-connect-child.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'public/auth', pathMatch: 'full' },
  
  // Public Routes
  {
    path: 'public',
    children: PUBLIC_ROUTES
  },
  
  // Private Routes
  {
    path: 'private',
    canActivate: [isConnectGuard],
    canActivateChild: [isConnectChildGuard],
    children: PRIVATE_ROUTES
  },
  
  // Legacy routes for backward compatibility
  { path: 'auth', redirectTo: 'public/auth' },
  { path: 'dashboard', redirectTo: 'private/dashboard' },
  { path: 'prendre-rdv', redirectTo: 'private/prendre-rdv' },
  { path: 'mes-demandes', redirectTo: 'private/mes-demandes' },
  { path: 'mes-rv', redirectTo: 'private/mes-rv' },
  { path: 'ordonnance', redirectTo: 'private/ordonnance' },
  
  { path: '**', redirectTo: 'public/auth' }
];
