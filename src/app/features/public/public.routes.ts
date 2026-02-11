import { Routes } from '@angular/router';
import { AuthComponent } from './auth/auth.component';
import { PatientComponent } from './patient/patient.component';

export const PUBLIC_ROUTES: Routes = [
  { path: 'auth', component: AuthComponent },
  { path: 'patient', component: PatientComponent },
  { path: '', redirectTo: 'auth', pathMatch: 'full' }
];
