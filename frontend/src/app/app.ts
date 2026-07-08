import { Component, signal, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { ClinicService } from './services/clinic.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private readonly clinicService = inject(ClinicService);
  private readonly router = inject(Router);

  // Clinic Signals bound to service-level state
  readonly clinicInfo = this.clinicService.clinicInfo;
  
  // Navigation & Interactive UI Signals
  readonly isMobileMenuOpen = signal<boolean>(false);

  ngOnInit(): void {
    // Load metadata once globally
    this.clinicService.getClinicInfo().subscribe();
    this.clinicService.getServices().subscribe();

    // Scroll to top on every navigation event
    if (typeof window !== 'undefined') {
      this.router.events.subscribe((evt) => {
        if (evt instanceof NavigationEnd) {
          window.scrollTo(0, 0);
          this.isMobileMenuOpen.set(false); // Close mobile navbar
        }
      });
    }
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update(val => !val);
  }
}
