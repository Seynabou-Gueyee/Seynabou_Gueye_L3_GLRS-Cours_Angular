export interface Patient {
  numero: string;
  nom: string;
  prenom: string;
  adresse: string;
  telephone: string;
  antecedents?: string;
}

export interface PatientRequestModel {
  numero: string;
  nom: string;
  prenom: string;
  telephone: string;
  adresse: string;
  antecedents: string;
}

export interface PatientFullModel {
  id: number;
  numero: string;
  nom: string;
  prenom: string;
  telephone: string;
  adresse: string;
  antecedents: string;
}


