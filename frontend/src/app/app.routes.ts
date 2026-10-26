import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { TratamientosComponent } from './components/tratamientos/tratamientos.component';
import { NosotrosComponent } from './components/nosotros/nosotros.component';
import { ConoceComponent } from './components/conoce/conoce.component';

export const routes: Routes = [
  { 
    path: '', 
    component: HomeComponent,
    title: 'Clínica de Ortodoncia Dr. Carlos | Talca - Especialistas en Sonrisas'
  },
  { 
    path: 'tratamientos', 
    component: TratamientosComponent,
    title: 'Tratamientos de Ortodoncia en Talca | Brackets y Ortopedia'
  },
  { 
    path: 'nosotros', 
    component: NosotrosComponent,
    title: 'Sobre el Dr. Carlos | Especialista en Ortodoncia Talca'
  },
  { 
    path: 'conoce', 
    component: ConoceComponent,
    title: 'Conoce Nuestra Clínica en Talca | Instalaciones Edificio Plaza'
  },
  { path: '**', redirectTo: '' }
];
