import { Observable } from 'rxjs';
import { DemandRVFilterMode, DemandListeResponse } from '../../models/demande.model';

export interface DemandeServiceInterface {
  getDemandespRV(filtredemande: DemandRVFilterMode): Observable<DemandListeResponse>;
}
