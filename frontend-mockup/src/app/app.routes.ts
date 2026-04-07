import { Routes } from '@angular/router';
import { LayoutComponent } from './core/layout/layout.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'auth/login',
    loadComponent: () =>
      import('./modules/users/login/login.component').then(
        m => m.LoginComponent
      )
  },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: '/auth/login',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./modules/dashboard/pages/dashboard-page.component').then(
            m => m.DashboardPageComponent
          )
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./modules/users/dashboard/user-dashboard.component').then(
            m => m.UserDashboardComponent
          )
      },
      {
        path: 'example',
        loadChildren: () =>
          import('./modules/example-module/routes/example.routes').then(
            m => m.EXAMPLE_ROUTES
          )
      }
    ]
  },
  {
    path: '**',
    redirectTo: '/auth/login'
  }
];
