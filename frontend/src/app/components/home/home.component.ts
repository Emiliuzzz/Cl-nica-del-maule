import { Component, signal, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ClinicService } from '../../services/clinic.service';
import { SafeUrlPipe } from '../../pipes/safe-url.pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, SafeUrlPipe],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly clinicService = inject(ClinicService);

  readonly clinicInfo = this.clinicService.clinicInfo;
  
  readonly contactForm: FormGroup;
  readonly formStatus = signal<'idle' | 'submitting' | 'success' | 'error'>('idle');

  constructor() {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      phone: ['', [Validators.required, Validators.pattern(/^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s\./0-9]*$/)]],
      subject: ['', [Validators.required]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngOnInit(): void {
    if (!this.clinicInfo()) {
      this.clinicService.getClinicInfo().subscribe();
    }
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const { name, phone, subject, message } = this.contactForm.value;

    // Guardar en el backend para registro histórico en el panel de administración
    this.clinicService.sendContactMessage({ name, phone, subject, message }).subscribe({
      error: (err) => console.warn('No se pudo sincronizar el mensaje con el backend:', err)
    });

    const text = `Hola, soy ${name}. Mi teléfono es ${phone}. Asunto: ${subject}. ${message}`;
    window.open(`https://wa.me/56932348246?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    this.formStatus.set('success');
    this.contactForm.reset();
    setTimeout(() => this.formStatus.set('idle'), 5000);
  }
}
