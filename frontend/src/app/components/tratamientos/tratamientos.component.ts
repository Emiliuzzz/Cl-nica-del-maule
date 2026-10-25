import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClinicService } from '../../services/clinic.service';
import { Service } from '../../models/clinic.models';

@Component({
  selector: 'app-tratamientos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tratamientos.component.html'
})
export class TratamientosComponent implements OnInit {
  private readonly clinicService = inject(ClinicService);

  readonly services = this.clinicService.services;
  readonly clinicInfo = this.clinicService.clinicInfo;
  readonly selectedService = signal<Service | null>(null);
  readonly featuredServices: Service[] = [
    {
      id: 1,
      title: 'Ortodoncia con brackets metálicos',
      short_description: 'Una alternativa efectiva para corregir dientes apiñados, separados o problemas de mordida.',
      long_description: 'Los brackets metálicos ayudan a mover gradualmente los dientes y mejorar su alineación y mordida. El plan y el tiempo de tratamiento dependen de la evaluación de cada caso.',
      icon_name: 'tooth',
      order: 1,
      is_active: true
    },
    {
      id: 2,
      title: 'Ortodoncia con brackets cerámicos',
      short_description: 'Brackets del color del diente para quienes buscan una alternativa más discreta.',
      long_description: 'Los brackets cerámicos permiten corregir problemas de alineación y mordida con una apariencia más discreta. Su indicación depende de las necesidades y características de cada paciente.',
      icon_name: 'sparkles',
      order: 2,
      is_active: true
    },
    {
      id: 3,
      title: 'Brackets autoligados',
      short_description: 'Un sistema de brackets que puede indicarse para distintos problemas de alineación dental.',
      long_description: 'El sistema autoligado utiliza brackets diseñados para sujetar el arco sin ligaduras elásticas convencionales. El ortodoncista evalúa si es adecuado para cada caso y define el plan de controles.',
      icon_name: 'smile',
      order: 3,
      is_active: true
    },
    {
      id: 4,
      title: 'Ortodoncia interceptiva infantil',
      short_description: 'Evaluación temprana del crecimiento y la mordida en niños y niñas.',
      long_description: 'Durante el crecimiento, una evaluación ortodóncica puede detectar a tiempo alteraciones en la posición dental o en la mordida. Si se requiere tratamiento, el especialista indicará el aparato y el momento apropiados.',
      icon_name: 'baby',
      order: 4,
      is_active: true
    }
  ];
  readonly displayServices = computed(() => {
    const currentServices = this.services();
    const missingServices = this.featuredServices.filter(
      featured => !currentServices.some(service => service.title.toLowerCase() === featured.title.toLowerCase())
    );
    return [...currentServices, ...missingServices].slice(0, 4);
  });

  ngOnInit(): void {
    if (this.services().length === 0) {
      this.clinicService.getServices().subscribe();
    }
    if (!this.clinicInfo()) {
      this.clinicService.getClinicInfo().subscribe();
    }
  }

  openServiceDetail(service: Service): void {
    this.selectedService.set(service);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }

  closeServiceDetail(): void {
    this.selectedService.set(null);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'auto';
    }
  }

  getSvgIcon(iconName: string): string {
    switch (iconName.toLowerCase()) {
      case 'tooth':
        return '<path d="M12 2C8.5 2 6 4.5 6 8c0 2.5 1.5 4.5 3 6v4c0 1.1.9 2 2 2h2c1.1 0 2-.9 2-2v-4c1.5-1.5 3-3.5 3-6 0-3.5-2.5-6-6-6zM9.5 14c-.8-1-1.5-2.2-1.5-4 0-2.2 1.5-4 4-4s4 1.8 4 4c0 1.8-.7 3-1.5 4H9.5z"/><path d="M10.5 17h3v1h-3z"/>';
      case 'sparkles':
        return '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>';
      case 'smile':
        return '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>';
      case 'baby':
        return '<path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c1.8 0 3.5.5 5 1.3"/><path d="M19 6.3c-.6-.7-1.3-1.3-2-2"/>';
      case 'shield-alert':
        return '<path d="M20 13c0 5-3.5 7.5-7.66 9.7a1 1 0 0 1-.68 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 .76-.97l8-2a1 1 0 0 1 .48 0l8 2A1 1 0 0 1 20 6v7z"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>';
      default:
        return '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>';
    }
  }
}
