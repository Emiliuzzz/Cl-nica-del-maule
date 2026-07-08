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
      email: ['', [Validators.required, Validators.email]],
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

    this.formStatus.set('submitting');
    
    this.clinicService.sendContactMessage(this.contactForm.value).subscribe({
      next: () => {
        this.formStatus.set('success');
        this.contactForm.reset();
        setTimeout(() => {
          this.formStatus.set('idle');
        }, 5000);
      },
      error: (err) => {
        console.error('Error submitting form:', err);
        this.formStatus.set('error');
      }
    });
  }
}
