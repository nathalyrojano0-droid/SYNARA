import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { DxTextBoxModule, DxButtonModule, DxNumberBoxModule, DxDateBoxModule, DxFormModule, DxTagBoxModule, DxColorBoxModule } from 'devextreme-angular';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, DxTextBoxModule, DxButtonModule, DxNumberBoxModule, DxDateBoxModule, DxFormModule, DxTagBoxModule, DxColorBoxModule],
  template: `
    <div class="login-container">
      <div class="login-card" [class.register-mode]="registerMode">
        <h1 class="brand-title">SYNARA</h1>
        <p class="subtitle">{{ registerMode ? 'CREAR NUEVA CUENTA' : 'ACCESO AL SISTEMA' }}</p>
        
        <form (ngSubmit)="onSubmit()">
          <!-- Vista de Login -->
          <div *ngIf="!registerMode" class="login-form">
            <div class="form-group">
              <label>Email</label>
              <dx-text-box [(value)]="email" placeholder="ejemplo@synara.com" mode="email"></dx-text-box>
            </div>
            <div class="form-group">
              <label>Contraseña</label>
              <dx-text-box [(value)]="password" mode="password" placeholder="••••••••"></dx-text-box>
            </div>
          </div>

          <!-- Vista de Registro (dx-form) -->
          <div *ngIf="registerMode" class="register-form">
            <dx-form [formData]="registrationData" [colCount]="2" labelLocation="top" class="custom-form">
              <dxi-item itemType="group" caption="DATOS PERSONALES" [colSpan]="2" [colCount]="2">
                <dxi-item dataField="firstName" label="Nombre" [isRequired]="true"></dxi-item>
                <dxi-item dataField="lastName" label="Apellido" [isRequired]="true"></dxi-item>
                <dxi-item dataField="age" label="Edad" editorType="dxNumberBox" [editorOptions]="{ min: 1, max: 120 }"></dxi-item>
                <dxi-item dataField="birthDate" label="Fecha de Nacimiento" editorType="dxDateBox" [editorOptions]="{ displayFormat: 'yyyy-MM-dd', pickerType: 'calendar' }"></dxi-item>
              </dxi-item>

              <dxi-item itemType="group" caption="CONTACTO" [colSpan]="2" [colCount]="2">
                <dxi-item dataField="email" label="Email" [isRequired]="true" [colSpan]="2" editorType="dxTextBox" [editorOptions]="{ mode: 'email' }"></dxi-item>
                <dxi-item dataField="phone" label="Teléfono" editorType="dxTextBox"></dxi-item>
                <dxi-item dataField="address" label="Dirección" editorType="dxTextBox"></dxi-item>
              </dxi-item>

              <dxi-item itemType="group" caption="PREFERENCIAS" [colSpan]="2" [colCount]="2">
                <dxi-item dataField="favoriteFood" label="Comida Favorita"></dxi-item>
                <dxi-item dataField="favoriteMusic" label="Música Favorita"></dxi-item>
                <dxi-item dataField="favoriteColor" label="Color Favorito" editorType="dxColorBox"></dxi-item>
                <dxi-item dataField="likedContentTypes" label="Intereses de Contenido" editorType="dxTagBox" [editorOptions]="{ items: contentTypes, placeholder: 'Selecciona lo que te gusta...', searchEnabled: true, showSelectionControls: true, applyValueMode: 'useButtons' }"></dxi-item>
              </dxi-item>

              <dxi-item itemType="group" caption="SEGURIDAD" [colSpan]="2">
                <dxi-item dataField="password" label="Contraseña" editorType="dxTextBox" [editorOptions]="{ mode: 'password' }" [isRequired]="true"></dxi-item>
              </dxi-item>
            </dx-form>
          </div>
          
          <div *ngIf="error" class="error-msg">
            <i class="dx-icon-warning"></i> {{ error }}
          </div>
          
          <div class="actions">
            <dx-button
              type="default"
              [stylingMode]="'contained'"
              [text]="loading ? 'Cargando...' : (registerMode ? 'Crear Cuenta' : 'Iniciar Sesión')"
              [disabled]="loading"
              [useSubmitBehavior]="true"
              width="100%"
              height="45px">
            </dx-button>
            
            <div class="toggle-links">
              <dx-button
                *ngIf="!registerMode"
                text="¿No tienes cuenta? Registrate aquí"
                [stylingMode]="'text'"
                (onClick)="toggleMode()"
                width="100%"
                class="register-toggle-btn">
              </dx-button>
              
              <a *ngIf="registerMode" href="javascript:void(0)" (click)="toggleMode()">
                ¿Ya tienes cuenta? Ingresar
              </a>
            </div>

            <dx-button
              *ngIf="registerMode"
              [text]="'Salir'"
              [stylingMode]="'text'"
              (onClick)="toggleMode()"
              width="100%"
              class="exit-button">
            </dx-button>
          </div>
        </form>
      </div>
    </div>
  `,
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  registerMode = false;
  email = '';
  password = '';
  
  registrationData: any = {
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    age: null,
    birthDate: null,
    favoriteFood: '',
    favoriteMusic: '',
    favoriteColor: '#B39DDB',
    likedContentTypes: [],
    phone: '',
    address: ''
  };

  contentTypes = [
    'Tecnología', 'Deportes', 'Música', 'Viajes', 'Cocina', 
    'Arte', 'Cine', 'Ciencia', 'Moda', 'Finanzas', 'Videojuegos'
  ];

  loading = false;
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  toggleMode() {
    this.registerMode = !this.registerMode;
    this.error = '';
  }

  onSubmit() {
    if (this.registerMode) {
      this.onRegister();
    } else {
      this.onLogin();
    }
  }

  onLogin() {
    this.loading = true;
    this.error = '';
    
    this.authService.login(this.email, this.password).subscribe({
      next: () => {
        this.router.navigate(['/users']);
      },
      error: (err: any) => {
        this.error = err.message || 'Error al iniciar sesión';
        this.loading = false;
      }
    });
  }

  onRegister() {
    const data = this.registrationData;
    if (!data.email || !data.password || !data.firstName || !data.lastName) {
      this.error = 'Por favor completa los campos obligatorios';
      return;
    }

    this.loading = true;
    this.error = '';

    this.authService.register(data).subscribe({
      next: () => {
        this.loading = false;
        this.registerMode = false;
        this.email = data.email; // Pre-fill login email
        this.error = '¡Registro exitoso! Ya puedes iniciar sesión.';
        // Reset registration data
        this.registrationData = {
          email: '', password: '', firstName: '', lastName: '', age: null, birthDate: null,
          favoriteFood: '', favoriteMusic: '', favoriteColor: '#2b8a3e', likedContentTypes: [], phone: '', address: ''
        };
      },
      error: (err: any) => {
        this.error = 'Error en el registro';
        this.loading = false;
      }
    });
  }
}
