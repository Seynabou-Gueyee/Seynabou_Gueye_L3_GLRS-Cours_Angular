import { StatutDemandeEnum, SpecialiteEnum } from './demande.model';

export interface DemandeFiltreModel {
  statut?: StatutDemandeEnum;
  specialite?: SpecialiteEnum;
  page?: number;
  pageSize?: number;
}

export interface PaginationModel {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface DemandesPaginatedModel {
  data: any[];
  pagination: PaginationModel;
}
