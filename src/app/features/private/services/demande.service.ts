import { Injectable } from '@angular/core';
import { DemandeModel, DemandeFiltreModel, DemandesPaginatedModel, PaginationModel } from '../../../shared/models';
import { MOCK_DEMANDES } from '../../../mock/demande.mock';

@Injectable({
  providedIn: 'root'
})
export class DemandeService {
  private demandes: DemandeModel[] = MOCK_DEMANDES;

  constructor() { }

  /**
   * Récupère toutes les demandes avec filtrage et pagination
   */
  getDemandes(filtre?: DemandeFiltreModel): DemandesPaginatedModel {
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

    return {
      data,
      pagination: {
        page,
        pageSize,
        total,
        totalPages
      }
    };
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
