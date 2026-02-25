import { Routes } from '@angular/router';
import { PrivateLayoutComponent } from './layouts/private-layout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { PrendreRdvComponent } from './pages/prendre-rdv/prendre-rdv.component';
import { MesRvComponent } from './pages/mes-rv/mes-rv.component';
import { OrdonnanceDetailComponent } from './pages/ordonnance/ordonnance-detail.component';
import { ListDemandeComponent } from './demande-rv/list-demande/list-demande.component';

export const PRIVATE_ROUTES: Routes = [
  {
    path: '',
    component: PrivateLayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'prendre-rdv', component: PrendreRdvComponent },
      { path: 'mes-demandes', component: ListDemandeComponent },
      { path: 'mes-rv', component: MesRvComponent },
      { path: 'ordonnance', component: OrdonnanceDetailComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }
];
