import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { ClinicInfo, Service, ContactMessage } from '../models/clinic.models';

@Injectable({
  providedIn: 'root'
})
export class ClinicService {
  private readonly http = inject(HttpClient);
  private apiUrl = 'https://cl-nica-del-maule.onrender.com/api';

  // Datos base para que la web cargue instantáneamente sin esperas ni pantallas en blanco
  readonly defaultClinicInfo: ClinicInfo = {
    name: 'Clínica de Ortodoncia Dr. Carlos',
    address: '1 Sur 690, oficinas 811–812, Edificio Plaza, Talca',
    phone: '+56 9 3234 8246',
    whatsapp: '56932348246',
    email: 'contacto@drcarlos.cl',
    schedule: 'Lunes a viernes de 9:00 a 19:00 hrs',
    map_iframe_url: 'https://maps.google.com/maps?q=1+Sur+690,+Talca,+Chile&t=&z=16&ie=UTF8&iwloc=&output=embed'
  };

  // Shared state signals
  readonly clinicInfo = signal<ClinicInfo | null>(this.defaultClinicInfo);
  readonly services = signal<Service[]>([]);

  getClinicInfo(): Observable<ClinicInfo> {
    return this.http.get<ClinicInfo>(`${this.apiUrl}/info/`).pipe(
      tap(info => {
        if (info && info.address) {
          this.clinicInfo.set(info);
        }
      })
    );
  }

  getServices(): Observable<Service[]> {
    return this.http.get<Service[]>(`${this.apiUrl}/services/`).pipe(
      tap(services => this.services.set(services))
    );
  }

  sendContactMessage(message: ContactMessage): Observable<ContactMessage> {
    return this.http.post<ContactMessage>(`${this.apiUrl}/contact/`, message);
  }
}
