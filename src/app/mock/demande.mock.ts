import { DemandeModel, StatutDemandeEnum, SpecialiteEnum } from '../shared/models';

export const MOCK_DEMANDES: DemandeModel[] = [
  {
    id: 1,
    date: '15 Jan 2026',
    type: 'Consultation',
    doctor: 'Moreau',
    specialite: SpecialiteEnum.CARDIOLOGUE,
    statut: StatutDemandeEnum.EN_ATTENTE,
    description: 'Consultation cardiologue'
  },
  {
    id: 2,
    date: '10 Jan 2026',
    type: 'Suivi',
    doctor: 'Dupont',
    specialite: SpecialiteEnum.DERMATOLOGUE,
    statut: StatutDemandeEnum.ACCEPTER,
    description: 'Suivi dermatologique'
  },
  {
    id: 3,
    date: '05 Jan 2026',
    type: 'Consultation',
    doctor: 'Martin',
    specialite: SpecialiteEnum.PEDIATRE,
    statut: StatutDemandeEnum.ACCEPTER,
    description: 'Consultation pédiatrie'
  },
  {
    id: 4,
    date: '28 Déc 2025',
    type: 'Urgence',
    doctor: 'Bernard',
    specialite: SpecialiteEnum.OPHTALMOLOGUE,
    statut: StatutDemandeEnum.REJETEE,
    description: 'Urgence ophtalmologie'
  },
  {
    id: 5,
    date: '20 Déc 2025',
    type: 'Suivi',
    doctor: 'Moreau',
    specialite: SpecialiteEnum.CARDIOLOGUE,
    statut: StatutDemandeEnum.EN_ATTENTE,
    description: 'Suivi cardiologique'
  }
];
