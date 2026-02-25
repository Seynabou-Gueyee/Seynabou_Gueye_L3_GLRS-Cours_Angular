// Enums
export enum StatutDemandeEnum {
  EN_ATTENTE = 'en_attente',
  ACCEPTER = 'accepter',
  REJETEE = 'rejetee'
}

export enum SpecialiteEnum {
  CARDIOLOGUE = 'cardiologue',
  DERMATOLOGUE = 'dermatologue',
  OPHTALMOLOGUE = 'ophtalmologue',
  PEDIATRE = 'pediatre',
  NEUROLOGUE = 'neurologue'
}

// Models
export interface DemandeModel {
  id?: string | number;
  date: string;
  type: string;
  doctor: string;
  specialite: SpecialiteEnum;
  statut: StatutDemandeEnum;
  description?: string;
}

export interface UserModel {
  id: string;
  name: string;
  email: string;
}

export type DemandeTuple = [string, string, string, string];

export class DemandeDTO {
  constructor(
    public date: string,
    public type: string,
    public doctor: string,
    public specialite: SpecialiteEnum
  ) {}
}
export interface DemandRVFilterMode {
  statut?: string;
  specialite?: string;
  page?: number;
  size?: number;
}

export interface DemandListeResponse {
  data: any[];
  totalPages: number;
  currentPage: number;
  totalItems: number;
  pages: number[];
  size: number;
}