import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DemandeService } from '../../services/demande.service';
import { DemandeModel, DemandeFiltreModel, StatutDemandeEnum, SpecialiteEnum, DemandesPaginatedModel } from '../../../../shared/models';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-mes-demandes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mes-demandes.component.html',
  styleUrl: './mes-demandes.component.css'
})
export class MesDemandesComponent implements OnInit, OnDestroy {
  // Enums pour le template
  StatutDemandeEnum = StatutDemandeEnum;
  SpecialiteEnum = SpecialiteEnum;

  // Filtres
  filterStatus: StatutDemandeEnum | '' = '';
  filterSpecialite: SpecialiteEnum | '' = '';

  // Pagination
  currentPage = 1;
  pageSize = 5;

  // Data
  demandesResult: DemandesPaginatedModel = {
    data: [],
    pagination: {
      page: 1,
      pageSize: 5,
      total: 0,
      totalPages: 0
    }
  };

  // Loading state
  isLoading = false;

  // Cleanup
  private destroy$ = new Subject<void>();

  constructor(private demandeService: DemandeService) { }

  ngOnInit(): void {
    this.loadDemandes();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadDemandes(): void {
    this.isLoading = true;
    const filtre: DemandeFiltreModel = {
      statut: this.filterStatus ? (this.filterStatus as StatutDemandeEnum) : undefined,
      specialite: this.filterSpecialite ? (this.filterSpecialite as SpecialiteEnum) : undefined,
      page: this.currentPage,
      pageSize: this.pageSize
    };
    
    this.demandeService.getDemandes(filtre)
      .then(response => {
        this.demandesResult = response;
        this.isLoading = false;
      })
      .catch(error => {
        console.error('Erreur lors du chargement des demandes:', error);
        this.isLoading = false;
      });
  }

  applyFilters(): void {
    this.currentPage = 1;
    this.loadDemandes();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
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
    const totalPages = this.demandesResult.pagination.totalPages;
    const maxPages = 5;
    const pages: number[] = [];
    for (let i = 1; i <= Math.min(totalPages, maxPages); i++) {
      pages.push(i);
    }
    return pages;
  }

  /**
   * Vérifie si une page est active
   */
  isPageActive(page: number): boolean {
    return page === this.demandesResult.pagination.page;
  }

  /**
   * Vérifie si le bouton précédent est désactivé
   */
  isPreviousDisabled(): boolean {
    return this.demandesResult.pagination.page === 1;
  }

  /**
   * Vérifie si le bouton suivant est désactivé
   */
  isNextDisabled(): boolean {
    return this.demandesResult.pagination.page === this.demandesResult.pagination.totalPages;
  }
}
