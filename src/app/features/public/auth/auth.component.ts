import { Component } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserLoginRequest } from '../../../core/models/user.model';
import { SecurityService } from '../../../core/services/security.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, JsonPipe],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent {
  loginForm!: FormGroup;
  signupForm!: FormGroup;
  isLoginMode = true;
  errorMessage = '';
  nom = '';

  // User login object
  userLogin: UserLoginRequest = {
    email: '',
    password: ''
  };

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private securityService: SecurityService
  ) {
    this.initLoginForm();
    this.initSignupForm();
  }

  initLoginForm(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  initSignupForm(): void {
    this.signupForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    });
  }

  toggleMode(): void {
    this.isLoginMode = !this.isLoginMode;
    this.errorMessage = '';
  }

  onLogin(): void {
    if(this.loginForm.valid){
      // Récupérer les valeurs du formulaire
      const loginData: UserLoginRequest = {
        email: this.loginForm.value.email,
        password: this.loginForm.value.password
      };
      console.log('Login data:', loginData);
      const loginResult = this.securityService.login(loginData);
      console.log('Login result:', loginResult);
      console.log('Is authenticated:', this.securityService.isAuthenticated());
      if(loginResult!=null){
        setTimeout(() => {
          this.router.navigate(['/private/dashboard']);
        }, 100);
      } else {
        this.errorMessage = 'Email ou mot de passe incorrect';
        console.log('Login failed');
      }
    }
  }

  onSignup(): void {
    if (this.signupForm.valid) {
      const { password, confirmPassword } = this.signupForm.value;
      if (password !== confirmPassword) {
        this.errorMessage = 'Les mots de passe ne correspondent pas';
        return;
      }
      // Simulated registration
      this.router.navigate(['/dashboard']);
    }
  }

  onInput(event: any): void {
    this.nom = event.target.value;
  }
}
