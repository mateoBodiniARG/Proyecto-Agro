import { User, Role } from '@/types';
import { StorageService } from './storage';

const USERS_KEY = 'agro_users';
const SESSION_KEY = 'agro_session';

class AuthService extends StorageService<User> {
    constructor() {
        super(USERS_KEY);
    }

    async login(email: string): Promise<User | null> {
        const users = await this.getAll();
        const user = users.find(u => u.email === email);
        if (user) {
            this.setSession(user);
            return user;
        }
        return null;
    }

    async register(data: Omit<User, 'id' | 'createdAt'>): Promise<User> {
        const existing = await this.find(u => u.email === data.email);
        if (existing.length > 0) {
            throw new Error('User already exists');
        }

        const newUser = await this.create({
            ...data,
            createdAt: new Date().toISOString(),
        });

        this.setSession(newUser);
        return newUser;
    }

    async getCurrentUser(): Promise<User | null> {
        if (typeof window === 'undefined') return null;
        const stored = localStorage.getItem(SESSION_KEY);
        return stored ? JSON.parse(stored) : null;
    }

    logout(): void {
        if (typeof window === 'undefined') return;
        localStorage.removeItem(SESSION_KEY);
    }

    private setSession(user: User): void {
        if (typeof window === 'undefined') return;
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    }
}

export const authService = new AuthService();
