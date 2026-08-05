import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../core/auth.service';
import { AdminService, AdminSummary } from '../../services/admin.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  summary: AdminSummary | null = null;
  selectedDate: string = new Date().toISOString().slice(0, 10); // today, in YYYY-MM-DD format
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    public authService: AuthService,
    private adminService: AdminService
  ) {}

  // TERM: ngOnInit() runs automatically ONCE, the moment this page
  // first appears - the standard place to "go fetch my data immediately".
  ngOnInit(): void {
    this.loadSummary();
  }

  loadSummary(): void {
    this.loading = true;
    this.errorMessage = '';

    this.adminService.getSummary(this.selectedDate).subscribe({
      next: (data) => {
        this.summary = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load summary';
        this.loading = false;
      }
    });
  }

  // Called every time the user picks a new date - re-fetches fresh data
  // for that specific date. This is the exact same idea as the
  // interactive mockup you approved, just now with REAL backend data
  // instead of a hardcoded lookup table.
  onDateChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.selectedDate = input.value;
    this.loadSummary();
  }

  logout(): void {
    this.authService.logout();
  }
}