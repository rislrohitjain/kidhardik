import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', children: [] },
  { path: 'drawing', children: [] },
  { path: 'draw', children: [] },
  { path: 'poems', children: [] },
  { path: 'rhymes', children: [] },
  { path: '**', redirectTo: '' },
];
