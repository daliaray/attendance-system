import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

// TERM: "interface" - describes the exact shape of the data we expect
// back from the backend. This isn't required, but it helps TypeScript
// catch mistakes (like typing "presentPct" as "presntPct") immediately,
// instead of discovering the bug only when the page looks wrong.
export interface AdminSummary {
  date: string;
  totalStudents: number;
  totalClasses: number;
  presentToday: number;
  absentToday: number;
  presentPct: number;
  redCount: number;
  orangeCount: number;
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  constructor(private http: HttpClient) {}

  getSummary(date: string) {
    // TERM: this returns an Observable (a "promise of data that
    // arrives later") - the component will "subscribe" to it to
    // actually get the real value once the backend responds.
    return this.http.get<AdminSummary>(`${environment.apiUrl}/admin/summary?date=${date}`);
  }
}