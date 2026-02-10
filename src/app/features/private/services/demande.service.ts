import { Injectable, OnInit, OnDestroy } from '@angular/core';
import { DemandeModel, DemandeFiltreModel, DemandesPaginatedModel, PaginationModel } from '../../../shared/models';
import { MOCK_DEMANDES } from '../../../mock/demande.mock';

/**
 * Interface de réponse pour les demandes
 */
export interface DemandeResponse extends DemandesPaginatedModel {
  success: boolean;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class DemandeService implements OnInit, OnDestroy {
  private demandes: DemandeModel[] = MOCK_DEMANDES;

  constructor() { }

  ngOnInit(): void {
    // Initialisation du service si nécessaire
  }

  ngOnDestroy(): void {
    // Nettoyage du service si nécessaire
  }

  /**
   * Récupère toutes les demandes avec filtrage et pagination
   * Simule un appel asynchrone au backend
   */
  getDemandes(filtre?: DemandeFiltreModel): Promise<DemandeResponse> {
    return new Promise((resolve) => {
      // Simuler un appel asynchrone au back-end
      setTimeout(() => {
        let filtered = [...this.demandes];

        // Appliquer les filtres
        if (filtre) {
          if (filtre.statut) {
            filtered = filtered.filter(d => d.statut === filtre.statut);
          }
          if (filtre.specialite) {
            filtered = filtered.filter(d => d.specialite === filtre.specialite);
          }
        }

        // Appliquer la pagination
        const page = filtre?.page || 1;
        const pageSize = filtre?.pageSize || 10;
        const start = (page - 1) * pageSize;
        const end = start + pageSize;
        
        const data = filtered.slice(start, end);
        const total = filtered.length;
        const totalPages = Math.ceil(total / pageSize);

        const response: DemandeResponse = {
          success: true,
          data,
          pagination: {
            page,
            pageSize,
            total,
            totalPages
          }
        };
        resolve(response);
      }, 500); // Simule une latence réseau de 500ms
    });
  }

  /**
   * Track by fonction pour les boucles ngFor
   */
  trackById(index: number, item: DemandeModel): any {
    return item.id ? item.id : index;
  }

  /**
   * Récupère une demande par ID
   */
  getDemande(id: string | number): DemandeModel | undefined {
    return this.demandes.find(d => d.id === id);
  }

  /**
   * Ajoute une nouvelle demande
   */
  addDemande(demande: DemandeModel): void {
    demande.id = Math.max(...this.demandes.map(d => d.id as number), 0) + 1;
    this.demandes.push(demande);
  }

  /**
   * Met à jour une demande
   */
  updateDemande(id: string | number, demande: DemandeModel): void {
    const index = this.demandes.findIndex(d => d.id === id);
    if (index !== -1) {
      this.demandes[index] = { ...demande, id };
    }
  }

  /**
   * Supprime une demande
   */
  deleteDemande(id: string | number): void {
    this.demandes = this.demandes.filter(d => d.id !== id);
  }
}
