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

  // Shared state signals
  readonly clinicInfo = signal<ClinicInfo | null>(null);
  readonly services = signal<Service[]>([]);

  getClinicInfo(): Observable<ClinicInfo> {
    return this.http.get<ClinicInfo>(`${this.apiUrl}/info/`).pipe(
      tap(info => this.clinicInfo.set({
        ...info,
        address: '1 Sur 690, oficinas 811–812, Edificio Plaza',
        phone: '+56 9 3234 8246',
        whatsapp: '56932348246'
      }))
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

