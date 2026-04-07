import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ExampleService } from '../services/example.service';
import { IExample } from '../models/example.model';

@Component({
  selector: 'app-example-detail-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div>
      <a routerLink="/example" style="font-size:0.85rem;color:#3b82f6;text-decoration:none">← Volver a la lista</a>

      <div *ngIf="loading" style="margin-top:1rem;color:#64748b">Cargando...</div>

      <div *ngIf="!loading && example" style="margin-top:1.5rem;background:#fff;border-radius:12px;padding:2rem;box-shadow:0 1px 4px rgba(0,0,0,0.07)">
        <h2 style="margin:0 0 0.5rem">{{ example.name }}</h2>
        <p style="color:#64748b">{{ example.description }}</p>

        <table style="border-collapse:collapse;width:100%;margin-top:1rem">
          <tr *ngFor="let row of fields">
            <td style="padding:0.5rem 0;color:#94a3b8;font-size:0.82rem;width:140px">{{ row.label }}</td>
            <td style="padding:0.5rem 0;color:#1e293b;font-size:0.9rem">{{ row.value }}</td>
          </tr>
        </table>
      </div>

      <div *ngIf="!loading && !example" style="margin-top:1rem;color:#ef4444">
        No se encontró el recurso con ID {{ id }}.
      </div>
    </div>
  `
})
export class ExampleDetailPageComponent implements OnInit {
  example: IExample | null = null;
  loading = true;
  id!: number;

  get fields() {
    if (!this.example) return [];
    return [
      { label: 'ID', value: this.example.id },
      { label: 'Estado', value: this.example.status },
      { label: 'Categoría', value: this.example.category },
      { label: 'Prioridad', value: this.example.priority },
      { label: 'Creado', value: this.example.createdAt },
      { label: 'Actualizado', value: this.example.updatedAt },
    ];
  }

  constructor(
    private route: ActivatedRoute,
    private exampleService: ExampleService
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.exampleService.getById(this.id).subscribe({
      next: (data) => { this.example = data; this.loading = false; },
      error: () => { this.example = null; this.loading = false; }
    });
  }
}
