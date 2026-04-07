import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersService, User, LoginLog } from '../../../core/services/users.service';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';
import { DxDataGridModule, DxButtonModule, DxPopupModule } from 'devextreme-angular';

@Component({
  selector: 'app-users-dashboard',
  standalone: true,
  imports: [CommonModule, DxDataGridModule, DxButtonModule, DxPopupModule],
  template: `
    <div class="dashboard-container">
      <header class="app-header">
        <div class="brand">
          <span class="logo-text">SYNARA</span>
          <span class="version-badge">FASE 1</span>
        </div>
        <div class="user-profile">
          <div class="user-meta">
            <span class="username">{{ currentUser?.name }}</span>
            <span class="role-tag">{{ currentUser?.role }}</span>
          </div>
          <dx-button
            icon="runner"
            text="Salir"
            hint="Cerrar Sesión"
            [stylingMode]="'text'"
            (onClick)="onLogout()"
            class="logout-button">
          </dx-button>
        </div>
      </header>

      <main class="dashboard-content">
        <div class="page-title">
          <h1>Usuarios</h1>
          <p class="subtitle">Gestión interactiva de perfiles con acceso detectado</p>
        </div>

        <div class="grid-section full-width">
          <dx-data-grid
            [dataSource]="loggedInUsers"
            [showBorders]="false"
            [columnAutoWidth]="true"
            [rowAlternationEnabled]="true"
            class="synara-grid premium-table">
            <dxo-search-panel [visible]="true" placeholder="Buscar por nombre, email o rol..."></dxo-search-panel>
            <dxo-selection mode="single"></dxo-selection>
            <dxo-paging [pageSize]="10"></dxo-paging>
            <dxo-pager [showPageSizeSelector]="true" [allowedPageSizes]="[10, 20, 50]"></dxo-pager>
            
            <dxi-column dataField="firstName" caption="Nombres" cellTemplate="nameTemplate"></dxi-column>
            <dxi-column dataField="lastName" caption="Apellidos" cellTemplate="nameTemplate"></dxi-column>
            <dxi-column dataField="age" caption="Edad" [width]="100" [alignment]="'center'"></dxi-column>
            <dxi-column dataField="email" caption="Correo Electrónico"></dxi-column>
            <dxi-column dataField="role" caption="Rol / Perfil" [width]="150" cellTemplate="roleTemplate"></dxi-column>
            <dxi-column dataField="isActive" caption="Estado" cellTemplate="userStatusTemplate" [width]="120"></dxi-column>
            
            <div *dxTemplate="let data of 'nameTemplate'">
              <a class="user-interactive-link" (click)="showUserDetail(data.data)">
                <i class="dx-icon-user"></i> {{ data.value }}
              </a>
            </div>

            <div *dxTemplate="let data of 'roleTemplate'">
              <span class="premium-role-badge smaller">{{ data.value }}</span>
            </div>

            <div *dxTemplate="let data of 'userStatusTemplate'">
              <span class="status-badge" [class.success]="data.value" [class.error]="!data.value">
                {{ data.value ? '● Activo' : '○ Inactivo' }}
              </span>
            </div>
          </dx-data-grid>
        </div>
      </main>

      <!-- Popup de Detalle de Usuario (Rediseño Synara) -->
      <dx-popup
        [(visible)]="popupVisible"
        [width]="650"
        [height]="'auto'"
        [showTitle]="false"
        [dragEnabled]="false"
        [hideOnOutsideClick]="true"
        [wrapperAttr]="{ class: 'synara-user-popup-wrapper' }">
        <div *dxTemplate="let data of 'content'">
          <div class="synara-profile-container" *ngIf="selectedUser">
            <!-- Cabecera Institucional -->
            <div class="profile-header">
              <div class="avatar-block">
                {{ selectedUser.firstName[0] }}{{ selectedUser.lastName[0] }}
              </div>
              <div class="title-block">
                <h2 class="user-name">{{ selectedUser.firstName }} {{ selectedUser.lastName }}</h2>
                <div class="user-role-badge">{{ selectedUser.role }}</div>
              </div>
              <dx-button
                icon="close"
                [stylingMode]="'text'"
                (onClick)="popupVisible = false"
                class="close-btn">
              </dx-button>
            </div>

            <div class="profile-body">
              <!-- Información Principal -->
              <div class="main-info-grid">
                <div class="info-card">
                  <h4><i class="dx-icon-user"></i> Datos Personales</h4>
                  <div class="data-row">
                    <span class="label">Nacimiento:</span>
                    <span class="value">{{ selectedUser.birthDate | date:'dd/MM/yyyy' }}</span>
                  </div>
                  <div class="data-row">
                    <span class="label">Edad:</span>
                    <span class="value">{{ selectedUser.age }} años</span>
                  </div>
                </div>

                <div class="info-card">
                  <h4><i class="dx-icon-card"></i> Contacto</h4>
                  <div class="data-row">
                    <span class="label">Email:</span>
                    <span class="value">{{ selectedUser.email }}</span>
                  </div>
                  <div class="data-row">
                    <span class="label">Teléfono:</span>
                    <span class="value">{{ selectedUser.phone || 'N/A' }}</span>
                  </div>
                </div>
              </div>

              <div class="info-card full-width">
                <h4><i class="dx-icon-home"></i> Residencia</h4>
                <div class="data-row">
                  <span class="value">{{ selectedUser.address || 'Sin dirección registrada' }}</span>
                </div>
              </div>

              <!-- Intereses y Gustos -->
              <div class="preferences-container">
                <h4><i class="dx-icon-favorites"></i> Preferencias & Gustos</h4>
                <div class="pref-grid">
                  <div class="pref-box">
                    <span class="p-label">Música</span>
                    <span class="p-value">{{ selectedUser.favoriteMusic || 'N/A' }}</span>
                  </div>
                  <div class="pref-box">
                    <span class="p-label">Comida</span>
                    <span class="p-value">{{ selectedUser.favoriteFood || 'N/A' }}</span>
                  </div>
                  <div class="pref-box">
                    <span class="p-label">Juegos</span>
                    <span class="p-value">{{ selectedUser.favoriteGames || 'N/A' }}</span>
                  </div>
                </div>

                <div class="tags-section">
                  <div class="tag-group">
                    <h5>Temas de Interés</h5>
                    <div class="tags">
                      <span class="syn-tag" *ngFor="let interest of selectedUser.topicsOfInterest">{{ interest }}</span>
                      <em *ngIf="!selectedUser.topicsOfInterest?.length">Sin temas</em>
                    </div>
                  </div>
                  <div class="tag-group">
                    <h5>Tipo de Contenido</h5>
                    <div class="tags">
                      <span class="syn-tag alt" *ngFor="let type of selectedUser.viewedContentTypes">{{ type }}</span>
                      <em *ngIf="!selectedUser.viewedContentTypes?.length">Sin contenido</em>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="profile-actions">
              <dx-button
                text="Enviar Mensaje"
                [type]="'default'"
                [stylingMode]="'contained'"
                icon="email"
                class="syn-btn-primary">
              </dx-button>
              <dx-button
                text="Cerrar Perfil"
                [type]="'normal'"
                [stylingMode]="'outlined'"
                (onClick)="popupVisible = false"
                class="syn-btn-secondary">
              </dx-button>
            </div>
          </div>
        </div>
      </dx-popup>
    </div>
  `,
  styleUrls: ['./user-dashboard.component.scss']
})
export class UserDashboardComponent implements OnInit {
  users: User[] = [];
  loginLogs: LoginLog[] = [];
  currentUser: any;
  
  selectedUser: User | null = null;
  popupVisible = false;

  constructor(
    private usersService: UsersService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/auth/login']);
      return;
    }

    this.loadData();
  }

  loadData() {
    this.usersService.getUsers().subscribe(users => this.users = users);
    this.usersService.getLoginLogs().subscribe(logs => this.loginLogs = logs);
  }

  get loggedInUsers() {
    const uniqueUserIds = new Set(this.loginLogs.filter(l => l.success).map(l => l.userId));
    return this.users.filter(u => uniqueUserIds.has(u.id));
  }

  get notLoggedInUsers() {
    const uniqueUserIds = new Set(this.loginLogs.filter(l => l.success).map(l => l.userId));
    return this.users.filter(u => !uniqueUserIds.has(u.id));
  }

  get recentLogs() {
    return this.loginLogs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  onLogout() {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }

  showUserDetail(user: User) {
    this.selectedUser = user;
    this.popupVisible = true;
  }
}
