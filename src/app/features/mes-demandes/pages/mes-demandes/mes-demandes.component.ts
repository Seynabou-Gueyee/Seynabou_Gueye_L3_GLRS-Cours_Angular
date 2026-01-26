import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-mes-demandes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mes-demandes.component.html',
  styleUrl: './mes-demandes.component.css'
})
export class MesDemandesComponent {
  filterStatus = '';
  filterType = '';

  allRequests = [
    { date: '15 Jan 2026', type: 'Consultation', doctor: 'Moreau', status: 'en attente' },
    { date: '10 Jan 2026', type: 'Suivi', doctor: 'Dupont', status: 'validée' },
    { date: '05 Jan 2026', type: 'Consultation', doctor: 'Martin', status: 'validée' },
    { date: '28 Déc 2025', type: 'Urgence', doctor: 'Bernard', status: 'rejetée' },
    { date: '20 Déc 2025', type: 'Suivi', doctor: 'Moreau', status: 'en attente' }
  ];

  filteredRequests = [...this.allRequests];

  applyFilters() {
    this.filteredRequests = this.allRequests.filter(request => {
      const statusMatch = !this.filterStatus || request.status === this.filterStatus;
      const typeMatch = !this.filterType || request.type === this.filterType;
      return statusMatch && typeMatch;
    });
  }
}
