import { Routes } from '@angular/router';

export const EXAMPLE_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../pages/example-list-page.component').then(m => m.ExampleListPageComponent)
  },
  {
    path: ':id',
    loadComponent: () =>
      import('../pages/example-detail-page.component').then(m => m.ExampleDetailPageComponent)
  }
];
