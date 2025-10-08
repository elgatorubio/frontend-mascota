import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isLoggedInSubject = new BehaviorSubject<boolean>(false);
  private currentUserSubject = new BehaviorSubject<string>('');

  isLoggedIn$ = this.isLoggedInSubject.asObservable();
  currentUser$ = this.currentUserSubject.asObservable();

  login(username: string, password: string): boolean {
    // Simulamos validación simple - cualquier texto es válido
    if (username.trim() && password.trim()) {
      this.isLoggedInSubject.next(true);
      this.currentUserSubject.next(username);
      localStorage.setItem('currentUser', username);
      return true;
    }
    return false;
  }

  logout(): void {
    this.isLoggedInSubject.next(false);
    this.currentUserSubject.next('');
    localStorage.removeItem('currentUser');
  }

  checkAuthStatus(): void {
    const user = localStorage.getItem('currentUser');
    if (user) {
      this.isLoggedInSubject.next(true);
      this.currentUserSubject.next(user);
    }
  }
}