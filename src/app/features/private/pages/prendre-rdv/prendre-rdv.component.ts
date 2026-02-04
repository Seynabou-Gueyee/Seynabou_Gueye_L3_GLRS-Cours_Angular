import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prendre-rdv',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './prendre-rdv.component.html',
  styleUrl: './prendre-rdv.component.css'
})
export class PrendreRdvComponent {
  currentStep = 1;
  selectedSpecialty: any;
  selectedDoctor: any;
  selectedDate = '';
  selectedTime = '';

  specialties = [
    { id: 1, name: 'Généraliste', icon: '👨‍⚕️', description: 'Consultation générale' },
    { id: 2, name: 'Cardiologue', icon: '❤️', description: 'Maladies du cœur' },
    { id: 3, name: 'Dermatologue', icon: '🔬', description: 'Maladies de la peau' },
    { id: 4, name: 'Ophtalmologue', icon: '👁️', description: 'Maladies des yeux' }
  ];

  doctors = [
    { id: 1, name: 'Moreau', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', specialty: 'Cardiologue', rating: 4.8 },
    { id: 2, name: 'Dupont', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', specialty: 'Cardiologue', rating: 4.6 },
    { id: 3, name: 'Martin', photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop', specialty: 'Cardiologue', rating: 4.9 }
  ];

  availableTimes = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];

  selectSpecialty(specialty: any) {
    this.selectedSpecialty = specialty;
  }

  selectDoctor(doctor: any) {
    this.selectedDoctor = doctor;
  }

  nextStep() {
    if (this.currentStep < 3) {
      this.currentStep++;
    }
  }

  previousStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  submitForm() {
    console.log('Formulaire soumis:', {
      specialty: this.selectedSpecialty,
      doctor: this.selectedDoctor,
      date: this.selectedDate,
      time: this.selectedTime
    });
    alert('Rendez-vous demandé avec succès !');
  }
}
