import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <div class="app-shell">
      <!-- Sidebar -->
      <aside class="sidebar">
        <div class="sidebar-logo">
          <h2>SYNARA</h2>
          <span class="badge-fase">Fase 1 · Mockup</span>
        </div>
        <nav class="sidebar-nav">
          <a routerLink="/dashboard" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">📊</span>
            <span>Dashboard</span>
          </a>
          <a routerLink="/example" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">📦</span>
            <span>Example Module</span>
          </a>
          <a routerLink="/users" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">👥</span>
            <span>Usuarios</span>
          </a>
        </nav>
      </aside>

      <!-- Main area -->
      <div class="main-area">
        <!-- Topbar -->
        <header class="topbar">
          <div class="topbar-left">
            <h1 class="page-title">SYNARA</h1>
          </div>
          <div class="topbar-right">
            <span class="env-badge">🟡 MOCKUP · localhost:3001</span>
          </div>
        </header>

        <!-- Page content -->
        <main class="content">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
  styles: [`
    .app-shell {
      display: flex;
      height: 100vh;
      background: var(--synara-bg);
    }

    .sidebar {
      width: 240px;
      background: var(--synara-card);
      color: var(--synara-text);
      display: flex;
      flex-direction: column;
      padding: 1.5rem 1rem;
      gap: 2rem;
      flex-shrink: 0;
      border-right: 1px solid rgba(44, 0, 62, 0.05);
    }

    .sidebar-logo h2 {
      margin: 0;
      font-size: 1.4rem;
      font-weight: 700;
      letter-spacing: 0.05em;
      color: var(--synara-primary);
    }

    .badge-fase {
      font-size: 0.65rem;
      background: var(--synara-secondary);
      color: var(--synara-card);
      border-radius: 4px;
      padding: 2px 6px;
      font-weight: 600;
      margin-top: 4px;
      display: inline-block;
    }

    .sidebar-nav {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.6rem 0.75rem;
      border-radius: 8px;
      color: rgba(255, 255, 255, 0.7);
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 500;
      transition: background 0.15s, color 0.15s;
    }

    .nav-item:hover, .nav-item.active {
      background: rgba(255, 255, 255, 0.15);
      color: #FFFFFF;
      font-weight: 600;
    }

    .nav-icon {
      font-size: 1rem;
    }

    .main-area {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .topbar {
      background: var(--synara-bg);
      border-bottom: 1px solid rgba(44, 0, 62, 0.05);
      padding: 0 2rem;
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-shrink: 0;
    }

    .page-title {
      margin: 0;
      font-size: 1.1rem;
      font-weight: 600;
      color: var(--synara-text);
    }

    .env-badge {
      font-size: 0.75rem;
      background: var(--synara-card);
      color: var(--synara-primary);
      border: 1px solid rgba(124, 77, 255, 0.2);
      border-radius: 20px;
      padding: 4px 12px;
      font-weight: 500;
    }

    .content {
      flex: 1;
      overflow-y: auto;
      padding: 2rem;
      background: var(--synara-bg);
    }
  `]
})
export class LayoutComponent {}
