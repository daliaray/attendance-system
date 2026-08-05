import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

interface LoginResponse {
  token: string;
  role: 'admin' | 'teacher' | 'parent';
  username: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private token: string | null = null;
  private role: string | null = null;

  constructor(private http: HttpClient, private router: Router) {}

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${environment.apiUrl}/auth/login`, { username, password })
      .pipe(
        tap((response: LoginResponse) => {
          this.token = response.token;
          this.role = response.role;
        })
      );
  }

  logout(): void {
    this.token = null;
    this.role = null;
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return this.token;
  }

  getRole(): string | null {
    return this.role;
  }

  isLoggedIn(): boolean {
    return this.token !== null;
  }
}