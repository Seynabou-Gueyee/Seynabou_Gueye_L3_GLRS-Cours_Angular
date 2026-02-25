import { Injectable } from '@angular/core';
import { UserModel, UserLoginRequest, UserLoginResponse } from '../models/user.model';
import { AUTH_USERS_MOCK } from '@mocks';

@Injectable({
  providedIn: 'root'
})
export class SecurityService {
  private readonly TOKEN_KEY = 'token';
  private readonly USER_KEY = 'current-user';

  constructor() { }

  login(userLoginRequest: UserLoginRequest): UserLoginResponse | null {
    const users = [...AUTH_USERS_MOCK];
    const user = users.find(u => u.email === userLoginRequest.email && u.password === userLoginRequest.password);
    
    if(user!==undefined){
      let userLoginResponse: UserLoginResponse = {
        token: 'fake-jwt-token',
        user: {
          id: parseInt(user.id),
          email: user.email,
          password: user.password,
          role: user.role as any,
          fullName: `${user.prenom} ${user.nom}`
        }
      };
      this.saveLocalStorage(userLoginResponse);
      return userLoginResponse;
    }
    
    return null;
  }

  private saveLocalStorage(userLoginResponse: UserLoginResponse): void {
    localStorage.setItem(this.TOKEN_KEY, userLoginResponse.token);
    const safeUser = { ...userLoginResponse.user, password: undefined };
    localStorage.setItem(this.USER_KEY, JSON.stringify(safeUser));
  }

  getCurrentUser(): UserLoginResponse | null {
    const token = localStorage.getItem(this.TOKEN_KEY);
    const userJson = localStorage.getItem(this.USER_KEY);
    if(token && userJson){
      const user: UserLoginResponse = {
        token: token,
        user: JSON.parse(userJson)
      };
      return user;
    }
    return null;
  }

  isAuthenticated(): boolean {
    return localStorage.getItem(this.TOKEN_KEY) !== null;
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }
}
