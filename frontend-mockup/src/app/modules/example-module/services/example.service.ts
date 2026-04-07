import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { IExample, IExampleCreateDto, IExampleUpdateDto } from '../models/example.model';

/**
 * ExampleService — Mock service using JSON Server backend.
 * See: /docs/API_CONTRACTS.md → RECURSO: Examples
 *
 * FASE 2: Replace base URL with real API endpoint:
 *   http://localhost:3001/examples → ${env.apiUrl}/api/examples
 */
@Injectable({ providedIn: 'root' })
export class ExampleService {
  private readonly apiUrl = `${environment.apiUrl}/examples`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<IExample[]> {
    return this.http.get<IExample[]>(this.apiUrl);
  }

  getById(id: number): Observable<IExample> {
    return this.http.get<IExample>(`${this.apiUrl}/${id}`);
  }

  create(dto: IExampleCreateDto): Observable<IExample> {
    return this.http.post<IExample>(this.apiUrl, dto);
  }

  update(id: number, dto: IExampleUpdateDto): Observable<IExample> {
    return this.http.patch<IExample>(`${this.apiUrl}/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
