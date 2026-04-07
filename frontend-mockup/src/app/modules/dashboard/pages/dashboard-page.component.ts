import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  template: `
    <div>
      <h2>📊 Dashboard</h2>
      <p>Bienvenido al sistema SYNARA — Fase 1 Mockup.</p>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-top:1.5rem;">
        <div style="background:#fff;border-radius:12px;padding:1.5rem;box-shadow:0 1px 4px rgba(0,0,0,0.07)">
          <div style="font-size:2rem;font-weight:700;color:#3b82f6">20</div>
          <div style="color:#64748b;font-size:0.85rem">Examples activos</div>
        </div>
        <div style="background:#fff;border-radius:12px;padding:1.5rem;box-shadow:0 1px 4px rgba(0,0,0,0.07)">
          <div style="font-size:2rem;font-weight:700;color:#10b981">10</div>
          <div style="color:#64748b;font-size:0.85rem">Usuarios registrados</div>
        </div>
        <div style="background:#fff;border-radius:12px;padding:1.5rem;box-shadow:0 1px 4px rgba(0,0,0,0.07)">
          <div style="font-size:2rem;font-weight:700;color:#f59e0b">🟡</div>
          <div style="color:#64748b;font-size:0.85rem">Fase 1 — Mockup activo</div>
        </div>
      </div>
    </div>
  `
})
export class DashboardPageComponent {}
