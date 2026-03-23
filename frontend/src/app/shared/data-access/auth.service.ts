import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';

export interface User {
  id: string;
  email: string;
  name: string;
  role?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API_URL = '/api/auth';
  
  // Using Signals for reactive state management
  private authStateSignal = signal<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
    error: null
  });
  
  // Using BehaviorSubject for legacy RxJS compatibility
  private authStateSubject = new BehaviorSubject<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
    error: null
  });
  
  // Public observables and signals
  authState$ = this.authStateSubject.asObservable();
  authState = this.authStateSignal.asReadonly();
  
  constructor(private http: HttpClient) {
    // Check for existing session on initialization
    this.checkAuthStatus();
  }
  
  // Computed signals for convenience
  user = this.authState().user;
  isAuthenticated = this.authState().isAuthenticated;
  isLoading = this.authState().isLoading;
  error = this.authState().error;
  
  login(email: string, password: string): Observable<void> {
    this.setLoadingState(true);
    
    return new Observable<void>(observer => {
      this.http.post<{user: User; token: string}>(`${this.API_URL}/login`, { email, password })
        .subscribe({
          next: (response) => {
            this.handleAuthSuccess(response.user, response.token);
            observer.next();
            observer.complete();
          },
          error: (error) => {
            this.handleAuthError(error.message || 'Login failed');
            observer.error(error);
          }
        });
    });
  }
  
  register(userData: Partial<User> & { password: string }): Observable<void> {
    this.setLoadingState(true);
    
    return new Observable<void>(observer => {
      this.http.post<{user: User; token: string}>(`${this.API_URL}/register`, userData)
        .subscribe({
          next: (response) => {
            this.handleAuthSuccess(response.user, response.token);
            observer.next();
            observer.complete();
          },
          error: (error) => {
            this.handleAuthError(error.message || 'Registration failed');
            observer.error(error);
          }
        });
    });
  }
  
  logout(): void {
    // Clear local storage
    localStorage.removeItem('auth_token');
    
    // Update state
    this.updateAuthState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null
    });
  }
  
  checkAuthStatus(): void {
    const token = localStorage.getItem('auth_token');
    
    if (token) {
      this.setLoadingState(true);
      
      this.http.get<{user: User}>(`${this.API_URL}/me`, {
        headers: { Authorization: `Bearer ${token}` }
      }).subscribe({
        next: (response) => {
          this.updateAuthState({
            user: response.user,
            isAuthenticated: true,
            isLoading: false,
            error: null
          });
        },
        error: () => {
          // Token is invalid, clear it
          this.logout();
        }
      });
    }
  }
  
  private handleAuthSuccess(user: User, token: string): void {
    // Store token
    localStorage.setItem('auth_token', token);
    
    // Update state
    this.updateAuthState({
      user,
      isAuthenticated: true,
      isLoading: false,
      error: null
    });
  }
  
  private handleAuthError(error: string): void {
    this.updateAuthState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error
    });
  }
  
  private setLoadingState(isLoading: boolean): void {
    const currentState = this.authState();
    this.updateAuthState({ ...currentState, isLoading });
  }
  
  private updateAuthState(newState: AuthState): void {
    this.authStateSignal.set(newState);
    this.authStateSubject.next(newState);
  }
}
