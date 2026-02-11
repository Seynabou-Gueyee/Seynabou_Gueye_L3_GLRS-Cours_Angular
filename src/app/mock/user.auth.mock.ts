import { UserLoginRequest } from '../core/models/user.model';

export const AUTH_USERS_MOCK: (UserLoginRequest & { id: string; nom: string; prenom: string; role: string })[] = [
  {
    id: 'user-001',
    email: 'doctor@example.com',
    password: 'password123',
    nom: 'Dupont',
    prenom: 'Dr. Jean',
    role: 'doctor'
  },
  {
    id: 'user-002',
    email: 'patient@example.com',
    password: 'password123',
    nom: 'Martin',
    prenom: 'Marie',
    role: 'patient'
  },
  {
    id: 'user-003',
    email: 'admin@example.com',
    password: 'admin123',
    nom: 'Bernard',
    prenom: 'Admin',
    role: 'admin'
  }
];
