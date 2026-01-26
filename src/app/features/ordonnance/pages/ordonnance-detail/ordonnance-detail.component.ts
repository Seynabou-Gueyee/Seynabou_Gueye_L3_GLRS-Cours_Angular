import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ordonnance-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ordonnance-detail.component.html',
  styleUrl: './ordonnance-detail.component.css'
})
export class OrdonnanceDetailComponent {
  downloadPDF() {
    console.log('Téléchargement du PDF...');
    alert('Ordonnance téléchargée en PDF');
  }

  printOrdonnance() {
    console.log('Impression de l\'ordonnance...');
    window.print();
  }
}
