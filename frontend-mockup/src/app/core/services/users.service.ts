import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

export interface User {
  id: number;
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  isActive: boolean;
  age?: number;
  birthDate?: string;
  phone?: string;
  address?: string;
  favoriteFood?: string;
  favoriteMusic?: string;
  favoriteGames?: string;
  favoriteColor?: string;
  topicsOfInterest?: string[];
  viewedContentTypes?: string[];
  createdAt: string;
}

export interface LoginLog {
  id: number;
  userId: number;
  userName: string;
  timestamp: string;
  success: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private apiUrl = 'http://localhost:3001';

  constructor(private http: HttpClient) { }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/users`);
  }

  getLoginLogs(): Observable<LoginLog[]> {
    return this.http.get<LoginLog[]>(`${this.apiUrl}/loginLogs`);
  }
}
