import { Injectable } from '@angular/core';

export interface SpotUser {
  id: string;
  nome: string;
  email: string;
  nacionalidade: string;
  cpf: string;
  telefonePais: string;
  telefone: string;
  dataNascimento: string;
  senha: string;
  aceitaComunicacoes: boolean;
  criadoEm: string;
}

export type NewSpotUser = Omit<SpotUser, 'id' | 'criadoEm'>;

const USERS_KEY = 'spot_users';
const SESSION_KEY = 'spot_session';

/**
 * Autenticação simples baseada em localStorage, pensada para prototipagem.
 *
 * ⚠️ A senha é guardada em texto puro no localStorage do dispositivo — isso é
 * aceitável para este protótipo local, mas não deve ser usado em produção.
 * Quando houver um backend, troque esta implementação por chamadas de API
 * com hashing/salvamento seguro de senha no servidor.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private getUsers(): SpotUser[] {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as SpotUser[]) : [];
  }

  private saveUsers(users: SpotUser[]): void {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  emailExists(email: string): boolean {
    const normalized = email.trim().toLowerCase();
    return this.getUsers().some((u) => u.email.toLowerCase() === normalized);
  }

  register(user: NewSpotUser): SpotUser {
    if (this.emailExists(user.email)) {
      throw new Error('Já existe uma conta com este e-mail.');
    }

    const newUser: SpotUser = {
      ...user,
      email: user.email.trim().toLowerCase(),
      id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}`,
      criadoEm: new Date().toISOString(),
    };

    const users = this.getUsers();
    users.push(newUser);
    this.saveUsers(users);
    this.setSession(newUser);
    return newUser;
  }

  login(email: string, senha: string): SpotUser | null {
    const normalized = email.trim().toLowerCase();
    const user = this.getUsers().find((u) => u.email.toLowerCase() === normalized);
    if (!user || user.senha !== senha) {
      return null;
    }
    this.setSession(user);
    return user;
  }

  logout(): void {
    localStorage.removeItem(SESSION_KEY);
  }

  /** Atualiza a senha de um usuário existente. Retorna false se o e-mail não estiver cadastrado. */
  resetPassword(email: string, novaSenha: string): boolean {
    const normalized = email.trim().toLowerCase();
    const users = this.getUsers();
    const index = users.findIndex((u) => u.email.toLowerCase() === normalized);
    if (index === -1) {
      return false;
    }
    users[index] = { ...users[index], senha: novaSenha };
    this.saveUsers(users);
    return true;
  }

  getCurrentUser(): SpotUser | null {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as SpotUser) : null;
  }

  private setSession(user: SpotUser): void {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }
}
