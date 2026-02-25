import { Component, OnInit, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DemandesMockService } from '../../../../shared/services/demandes.mock.services';
import { DemandListeResponse, DemandRVFilterMode, StatutDemandeEnum, SpecialiteEnum, DemandeModel } from '../../../../shared/models';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-mes-demandes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mes-demandes.component.html',
  styleUrl: './mes-demandes.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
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
  demandesResult: DemandListeResponse = {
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
  private destroy$ = new Subject<void>();

  constructor(private demandeService: DemandesMockService) { }

  ngOnInit(): void {
    this.loadDemandes();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadDemandes(): void {
    this.isLoading = true;
    const filtre: DemandRVFilterMode = {
      statut: this.filterStatus || '',
      specialite: this.filterSpecialite || '',
      page: this.currentPage,
      size: this.pageSize
    };
    
    this.demandeService.getDemandespRV(filtre)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.demandesResult = response;
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Erreur lors du chargement des demandes:', error);
          this.isLoading = false;
        }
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
    return this.demandesResult.pages;
  }

  /**
   * Vérifie si une page est active
   */
  isPageActive(page: number): boolean {
    return page === this.demandesResult.currentPage;
  }

  /**
   * Vérifie si le bouton précédent est désactivé
   */
  isPreviousDisabled(): boolean {
    return this.demandesResult.currentPage === 1;
  }

  /**
   * Vérifie si le bouton suivant est désactivé
   */
  isNextDisabled(): boolean {
    return this.demandesResult.currentPage === this.demandesResult.totalPages;
  }
}
