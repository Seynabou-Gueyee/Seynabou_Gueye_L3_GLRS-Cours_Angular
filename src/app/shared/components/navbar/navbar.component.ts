import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SecurityService } from '../../../core/services/security.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  constructor(
    private securityService: SecurityService,
    private router: Router
  ) { }

  logout(): void {
    // Logic to handle logout can be added here
    alert('Logout clicked');
    this.securityService.logout();
    this.router.navigate(['/public/login']);
  }

}
