import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-mes-rv',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './mes-rv.component.html',
  styleUrl: './mes-rv.component.css'
})
export class MesRvComponent {
  appointments = [
    { 
      day: '25', 
      month: 'JAN', 
      doctor: 'Moreau', 
      specialty: 'Cardiologue',
      datetime: '25 Jan - 14:30',
      status: 'confirmé',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    },
    { 
      day: '18', 
      month: 'JAN', 
      doctor: 'Dupont', 
      specialty: 'Généraliste',
      datetime: '18 Jan - 10:00',
      status: 'confirmé',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
    },
    { 
      day: '10', 
      month: 'JAN', 
      doctor: 'Martin', 
      specialty: 'Dermatologue',
      datetime: '10 Jan - 15:30',
      status: 'passé',
      photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
    },
    { 
      day: '05', 
      month: 'JAN', 
      doctor: 'Bernard', 
      specialty: 'Ophtalmologue',
      datetime: '05 Jan - 11:00',
      status: 'passé',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    }
  ];
}
