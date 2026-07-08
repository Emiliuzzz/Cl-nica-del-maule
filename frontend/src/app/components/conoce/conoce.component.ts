import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClinicService } from '../../services/clinic.service';

@Component({
  selector: 'app-conoce',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './conoce.component.html'
})
export class ConoceComponent implements OnInit {
  private readonly clinicService = inject(ClinicService);

  readonly clinicInfo = this.clinicService.clinicInfo;

  ngOnInit(): void {
    if (!this.clinicInfo()) {
      this.clinicService.getClinicInfo().subscribe();
    }
  }
}
