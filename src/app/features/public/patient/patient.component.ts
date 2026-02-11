import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PatientRequestModel } from '../../../shared/models/patient.model';
import { PatientService } from '../services/patient.service';

type PatientRequest = PatientRequestModel;

@Component({
  selector: 'app-patient',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './patient.component.html',
  styleUrl: './patient.component.css'
})
export class PatientComponent {
  patientForm!: FormGroup;
  submitted: boolean = false;
  messageSucces: string = '';

  constructor(private fb: FormBuilder, private patientService: PatientService) {
    this.patientForm = this.fb.group({
      numero: new FormControl('', [Validators.required, Validators.minLength(5)]),
      nom: ['', [Validators.required]],
      prenom: ['', [Validators.required]],
      adresse: ['', [Validators.required, Validators.minLength(10)]],
      telephone: ['', [Validators.required, Validators.pattern(/^[+]?[0-9\s\-\(\)]{8,}$/)]],
      antecedents: [''],
    });
  }

  get controls() {
    return this.patientForm.controls;
  }

  get f() {
    return this.patientForm.controls;
  }

  isFieldInvalid(fieldName: string): boolean {
    const fieldCtrl = this.f[fieldName];
    return !!(fieldCtrl && fieldCtrl.invalid && (fieldCtrl.dirty || fieldCtrl.touched));
  }

  onSubmit(): void {
    this.submitted = true;
    if(this.patientForm.valid) {
      const patientData: PatientRequest = this.patientForm.value;
      this.patientService.createPatient(patientData);
      this.messageSucces = 'Patient créé avec succès !';
    }
  }

  onReset(): void {
    this.messageSucces = '';
    this.patientForm.reset();
  }
}
