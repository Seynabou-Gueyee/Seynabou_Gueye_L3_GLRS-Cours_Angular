import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { UserLoginRequest } from '../../../core/models/user.model';
import { SecurityService } from '../../../core/services/security.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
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

  onLogin(formCtrl: NgForm): void {
    if(formCtrl.invalid){
      this.errorMessage = 'Veuillez remplir correctement le formulaire.';
      return;
    }

    const loginResult = this.securityService.login(this.userLogin);
    if(loginResult!=null){
      this.errorMessage = '';
      this.router.navigate(['/private/dashboard']);
    } else {
      this.errorMessage = 'Email ou mot de passe incorrect.';
      console.log('Login failed');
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

  isFieldInvalid(fieldName: string, formCtrl: NgForm): boolean {
    const fieldCtrl = formCtrl?.controls[fieldName];
    return !!(fieldCtrl && fieldCtrl.invalid && (fieldCtrl.dirty || fieldCtrl.touched));
  }
}
