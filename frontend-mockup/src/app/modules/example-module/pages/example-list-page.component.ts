import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ExampleService } from '../services/example.service';
import { IExample } from '../models/example.model';

@Component({
  selector: 'app-example-list-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem">
        <h2 style="margin:0">📦 Example Module</h2>
        <span style="font-size:0.75rem;background:#dbeafe;color:#1d4ed8;border-radius:20px;padding:4px 12px">
          Mock · JSON Server
        </span>
      </div>

      <div *ngIf="loading" style="color:#64748b">Cargando...</div>

      <div *ngIf="!loading" style="display:grid;gap:0.75rem">
        <div *ngFor="let item of examples"
             style="background:#fff;border-radius:10px;padding:1rem 1.25rem;box-shadow:0 1px 3px rgba(0,0,0,0.06);display:flex;align-items:center;justify-content:space-between">
          <div>
            <div style="font-weight:600;color:#1e293b">{{ item.name }}</div>
            <div style="font-size:0.8rem;color:#64748b;margin-top:2px">{{ item.description }}</div>
          </div>
          <div style="display:flex;gap:0.5rem;align-items:center">
            <span [style.background]="statusColor(item.status)"
                  style="font-size:0.7rem;color:#fff;border-radius:20px;padding:3px 10px;font-weight:600;text-transform:uppercase">
              {{ item.status }}
            </span>
            <a [routerLink]="['/example', item.id]"
               style="font-size:0.8rem;color:#3b82f6;text-decoration:none">Ver →</a>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ExampleListPageComponent implements OnInit {
  examples: IExample[] = [];
  loading = true;

  constructor(private exampleService: ExampleService) {}

  ngOnInit() {
    this.exampleService.getAll().subscribe({
      next: (data) => { this.examples = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  statusColor(status: string): string {
    return { active: '#10b981', inactive: '#94a3b8', pending: '#f59e0b' }[status] || '#64748b';
  }
}
