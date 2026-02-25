import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { MOCK_DEMANDES } from '../../mock';
import { environment } from '../../../environments/environment';
import { DemandeServiceInterface } from './interfaces/demande.interface.services';
import { DemandRVFilterMode, DemandListeResponse } from '../models/demande.model';

@Injectable({
  providedIn: 'root'
})
export class DemandesMockService implements DemandeServiceInterface {

  public getDemandespRV(filtredemande: DemandRVFilterMode): Observable<DemandListeResponse> {
    let demandes = [...MOCK_DEMANDES];

    if (filtredemande.statut && filtredemande.statut.trim() !== '') {
      const statutFilter = filtredemande.statut;
      demandes = demandes.filter(d => d.statut.toLowerCase().includes(statutFilter.toLowerCase()));
    }
    if (filtredemande.specialite && filtredemande.specialite.trim() !== '') {
      const specialiteFilter = filtredemande.specialite;
      demandes = demandes.filter(d => d.specialite.toLowerCase().includes(specialiteFilter.toLowerCase()));
    }

    const page = filtredemande.page || 1;
    const size = filtredemande.size || environment.limit || 5;

    const startIndex = (page - 1) * size;
    const endIndex = startIndex + size;
    const totalPages = Math.ceil(demandes.length / size);

    const pages: number[] = Array.from({ length: totalPages }, (_, i) => i + 1);
    const demandesByPage = demandes.slice(startIndex, endIndex);

    return of({
      data: demandesByPage,
      totalPages: totalPages,
      currentPage: page,
      totalItems: demandes.length,
      pages: pages,
      size: size
    });
  }
}
