/**
 * Enum pour les rôles utilisateur
 */
export type UserRole = 'PATIENT' | 'MEDECIN' | 'SECRETAIRE' | 'ADMIN';

/**
 * Entity model for User
 */
export interface UserModel {
  id: number;
  email: string;
  password: string;
  role: UserRole;
  fullName?: string;
}

/**
 * Request model for user login
 */
export interface UserLoginRequest {
  email: string;
  password: string;
}

/**
 * Response model for user login
 */
export interface UserLoginResponse {
  token: string;
  user: UserModel;
}
