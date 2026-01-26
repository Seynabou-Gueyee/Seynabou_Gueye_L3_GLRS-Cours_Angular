import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/pages/dashboard/dashboard.component';
import { PrendreRdvComponent } from './features/prendre-rdv/pages/prendre-rdv/prendre-rdv.component';
import { MesDemandesComponent } from './features/mes-demandes/pages/mes-demandes/mes-demandes.component';
import { MesRvComponent } from './features/mes-rv/pages/mes-rv/mes-rv.component';
import { OrdonnanceDetailComponent } from './features/ordonnance/pages/ordonnance-detail/ordonnance-detail.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'prendre-rdv', component: PrendreRdvComponent },
  { path: 'mes-demandes', component: MesDemandesComponent },
  { path: 'mes-rv', component: MesRvComponent },
  { path: 'ordonnance', component: OrdonnanceDetailComponent },
  { path: '**', redirectTo: 'dashboard' }
];
