import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3001'; // match backend-mock port
  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      this.currentUserSubject.next(JSON.parse(savedUser));
    }
  }

  login(email: string, password: string): Observable<any> {
    // In Fase 1 (Mock), we check against the users in db.json
    return this.http.get<any[]>(`${this.apiUrl}/users?email=${email}`).pipe(
      map(users => {
        if (users.length > 0 && users[0].isActive) {
          const user = users[0];
          // Simple mock token
          const authResponse = {
            token: 'mock-jwt-token-' + Math.random().toString(36).substring(7),
            user: user
          };
          localStorage.setItem('currentUser', JSON.stringify(authResponse));
          this.currentUserSubject.next(authResponse);
          return authResponse;
        } else {
          return throwError(() => new Error('Credenciales inválidas o usuario inactivo'));
        }
      }),
      catchError(err => throwError(() => err))
    );
  }

  register(userData: any): Observable<any> {
    // In Fase 1 (Mock), we just POST to /users in json-server
    const newUser = {
      ...userData,
      name: `${userData.firstName} ${userData.lastName}`,
      role: 'user',
      isActive: true,
      createdAt: new Date().toISOString()
    };
    return this.http.post<any>(`${this.apiUrl}/users`, newUser);
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }

  isAuthenticated(): boolean {
    return !!this.currentUserSubject.value;
  }

  getCurrentUser() {
    return this.currentUserSubject.value?.user;
  }
}
