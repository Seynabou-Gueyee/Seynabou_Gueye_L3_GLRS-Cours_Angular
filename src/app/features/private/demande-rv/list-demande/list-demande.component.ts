import { Component, OnInit, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DemandListeResponse, DemandRVFilterMode, StatutDemandeEnum, SpecialiteEnum, DemandeModel } from '../../../../shared/models';
import { DemandesMockService } from '../../../../shared/services/demandes.mock.services';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-list-demande',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './list-demande.component.html',
  styleUrl: './list-demande.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListDemandeComponent implements OnInit, OnDestroy {
  title: string = "Mes Demandes de RV";

  // Enums pour le template
  StatutDemandeEnum = StatutDemandeEnum;
  SpecialiteEnum = SpecialiteEnum;

  // Filtres
  filterStatus: StatutDemandeEnum | '' = '';
  filterSpecialite: SpecialiteEnum | '' = '';

  // Filter object
  filter: DemandRVFilterMode = {
    statut: '',
    specialite: '',
    page: 1,
    size: 5
  };

  // Data
  demandeResponse: DemandListeResponse = {
    data: [],
    totalPages: 0,
    currentPage: 1,
    totalItems: 0,
    pages: [],
    size: 5
  };

  // Loading state
  isLoading = false;

  // Cleanup
  private subscription?: Subscription;

  constructor(private demandeService: DemandesMockService) { }

  ngOnInit(): void {
    this.loadDemandes();
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  loadDemandes(): void {
    this.subscription = this.demandeService.getDemandespRV(this.filter).subscribe({
      next: (response: DemandListeResponse) => {
        this.demandeResponse = response;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des demandes:', error);
      },
      complete: () => { console.log('Chargement des demandes terminé.'); }
    });
  }

  applyFilters(): void {
    this.filter.page = 1;
    this.filter.statut = this.filterStatus || '';
    this.filter.specialite = this.filterSpecialite || '';
    this.loadDemandes();
  }

  onPageChange(page: number): void {
    this.filter.page = page;
    this.loadDemandes();
  }

  getStatutBadgeClass(statut: StatutDemandeEnum): string {
    const statusMap: { [key in StatutDemandeEnum]: string } = {
      [StatutDemandeEnum.EN_ATTENTE]: 'badge-en-attente',
      [StatutDemandeEnum.ACCEPTER]: 'badge-accepter',
      [StatutDemandeEnum.REJETEE]: 'badge-rejetee'
    };
    return statusMap[statut] || '';
  }

  getStatutLabel(statut: StatutDemandeEnum): string {
    const labelMap: { [key in StatutDemandeEnum]: string } = {
      [StatutDemandeEnum.EN_ATTENTE]: 'En attente',
      [StatutDemandeEnum.ACCEPTER]: 'Acceptée',
      [StatutDemandeEnum.REJETEE]: 'Rejetée'
    };
    return labelMap[statut] || statut;
  }

  trackByFn(index: number, item: DemandeModel): any {
    return item.id ? item.id : index;
  }

  getPageNumbers(): number[] {
    return this.demandeResponse.pages;
  }

  /**
   * Vérifie si une page est active
   */
  isPageActive(page: number): boolean {
    return page === (this.filter.page || 1);
  }

  /**
   * Vérifie si le bouton précédent est désactivé
   */
  isPreviousDisabled(): boolean {
    return (this.filter.page || 1) === 1;
  }

  /**
   * Vérifie si le bouton suivant est désactivé
   */
  isNextDisabled(): boolean {
    return (this.filter.page || 1) >= this.demandeResponse.totalPages;
  }

  onFilterStatusAndSpecialiteChange(): void {
    this.filter.statut = this.filterStatus || '';
    this.filter.specialite = this.filterSpecialite || '';
    this.loadDemandes();
  }
}
