import { TestBed } from '@angular/core/testing';

import { PatientService } from './patient.service';

describe('PatientService', () => {
  let service: PatientService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PatientService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get all patients', (done) => {
    service.getPatients().subscribe(patients => {
      expect(patients.length).toBeGreaterThan(0);
      done();
    });
  });

  it('should get patient by id', (done) => {
    service.getPatientById(1).subscribe(patient => {
      expect(patient).toBeTruthy();
      expect(patient?.id).toBe(1);
      done();
    });
  });

  it('should create a new patient', (done) => {
    const newPatient = {
      numero: 'P999',
      nom: 'Test',
      prenom: 'Patient',
      telephone: '+221701234567',
      adresse: 'Test Address 123',
      antecedents: ''
    };

    service.createPatient(newPatient).subscribe(patient => {
      expect(patient).toBeTruthy();
      expect(patient.nom).toBe('Test');
      done();
    });
  });

  it('should update an existing patient', (done) => {
    const updatedPatient = {
      numero: 'P001',
      nom: 'Dupont Updated',
      prenom: 'Jean',
      telephone: '+221701234567',
      adresse: 'New Address',
      antecedents: 'Updated antecedents'
    };

    service.updatePatient(1, updatedPatient).subscribe(patient => {
      expect(patient).toBeTruthy();
      expect(patient?.nom).toBe('Dupont Updated');
      done();
    });
  });

  it('should delete a patient', (done) => {
    service.deletePatient(1).subscribe(result => {
      expect(result).toBe(true);
      done();
    });
  });
});
