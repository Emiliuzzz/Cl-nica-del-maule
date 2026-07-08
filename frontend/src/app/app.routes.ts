import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { TratamientosComponent } from './components/tratamientos/tratamientos.component';
import { NosotrosComponent } from './components/nosotros/nosotros.component';
import { ConoceComponent } from './components/conoce/conoce.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'tratamientos', component: TratamientosComponent },
  { path: 'nosotros', component: NosotrosComponent },
  { path: 'conoce', component: ConoceComponent },
  { path: '**', redirectTo: '' }
];

