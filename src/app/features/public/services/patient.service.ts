import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { PatientModel, PatientRequest } from '../../../shared/models/patient.model';
import { MOCK_PATIENTS } from '../../../mock/patient.mock';

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private patientsSubject = new BehaviorSubject<PatientModel[]>(MOCK_PATIENTS);
  public patients$: Observable<PatientModel[]> = this.patientsSubject.asObservable();

  constructor() {}

  /**
   * Get all patients
   */
  getPatients(): Observable<PatientModel[]> {
    return this.patients$;
  }

  /**
   * Get patient by id
   */
  getPatientById(id: number): Observable<PatientModel | undefined> {
    return new Observable(observer => {
      const patients = this.patientsSubject.value;
      const patient = patients.find(p => p.id === id);
      observer.next(patient);
      observer.complete();
    });
  }

  /**
   * Create a new patient
   */
  createPatient(patientData: PatientRequest): Observable<PatientModel> {
    return new Observable(observer => {
      try {
        const patients = this.patientsSubject.value;
        const newId = Math.max(...patients.map(p => p.id), 0) + 1;
        const newPatient: PatientModel = {
          id: newId,
          ...patientData
        };
        const updatedPatients = [...patients, newPatient];
        this.patientsSubject.next(updatedPatients);
        observer.next(newPatient);
        observer.complete();
      } catch (error) {
        observer.error(error);
      }
    });
  }

  /**
   * Update an existing patient
   */
  updatePatient(id: number, patientData: PatientRequest): Observable<PatientModel | undefined> {
    return new Observable(observer => {
      try {
        const patients = this.patientsSubject.value;
        const index = patients.findIndex(p => p.id === id);
        if (index !== -1) {
          const updatedPatient: PatientModel = {
            id,
            ...patientData
          };
          const updatedPatients = [...patients];
          updatedPatients[index] = updatedPatient;
          this.patientsSubject.next(updatedPatients);
          observer.next(updatedPatient);
        } else {
          observer.next(undefined);
        }
        observer.complete();
      } catch (error) {
        observer.error(error);
      }
    });
  }

  /**
   * Delete a patient
   */
  deletePatient(id: number): Observable<boolean> {
    return new Observable(observer => {
      try {
        const patients = this.patientsSubject.value;
        const index = patients.findIndex(p => p.id === id);
        if (index !== -1) {
          const updatedPatients = patients.filter(p => p.id !== id);
          this.patientsSubject.next(updatedPatients);
          observer.next(true);
        } else {
          observer.next(false);
        }
        observer.complete();
      } catch (error) {
        observer.error(error);
      }
    });
  }
}
