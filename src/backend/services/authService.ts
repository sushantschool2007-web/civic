import type { UserProfile } from '../types/issue';
import { MOCK_USER } from '../data/mockData';

export interface RegisterDTO {
  name: string;
  email: string;
  password?: string;
  ward?: string;
}

export class AuthService {
  private static currentUser: UserProfile | null = MOCK_USER;

  public static getCurrentUser(): UserProfile | null {
    return this.currentUser;
  }

  public static login(email: string): UserProfile {
    // If logging in as inspector
    if (email.toLowerCase().includes('inspector') || email.toLowerCase().includes('gov')) {
      const inspector: UserProfile = {
        name: 'Inspector Rajesh',
        email,
        role: 'admin',
        ward: 'Ward 14 - Metro Central',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
      };
      this.currentUser = inspector;
      return inspector;
    }

    const citizen: UserProfile = {
      name: 'Jane Doe',
      email,
      role: 'citizen',
      ward: 'Ward 14 - Metro Central',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    };
    this.currentUser = citizen;
    return citizen;
  }

  public static register(dto: RegisterDTO): UserProfile {
    const newUser: UserProfile = {
      name: dto.name,
      email: dto.email,
      role: 'citizen',
      ward: dto.ward || 'Ward 14 - Metro Central',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    };
    this.currentUser = newUser;
    return newUser;
  }

  public static logout(): void {
    this.currentUser = null;
  }
}
