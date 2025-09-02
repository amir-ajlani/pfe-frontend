import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse, HttpEvent } from '@angular/common/http';
import {BehaviorSubject, Observable, tap} from 'rxjs';
import { LoginRequestDTO } from '../model/loginRequestDTO';
import { Configuration } from '../configuration';
import { Router } from "@angular/router";
import { LoginResponseDTO } from "../model/loginResponseDTO";

@Injectable({
  providedIn: 'root'
})
export class AuthControllerService {
  private readonly TOKEN_KEY = 'token';
  private readonly USER_KEY = 'user';

  private currentUserSubject = new BehaviorSubject<LoginResponseDTO | null>(this.getCurrentUser());
  public currentUser$ = this.currentUserSubject.asObservable();

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasValidToken());
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(
    private httpClient: HttpClient,
    private configuration: Configuration,
    private router: Router
  ) {}

  public login1(body: LoginRequestDTO): Observable<LoginResponseDTO> {
    return this.httpClient
      .post<LoginResponseDTO>(`${this.configuration.basePath}/auth/login`, body, {
        withCredentials: this.configuration.withCredentials,
        headers: new HttpHeaders()
          .set('Accept', this.configuration.selectHeaderAccept(['*/*']) || '*/*')
          .set('Content-Type', this.configuration.selectHeaderContentType(['application/json']) || 'application/json')
      })
      .pipe(
        tap((response: LoginResponseDTO) => {
          this.setSession(response); // <---- ICI on met la session
        })
      );
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
    this.router.navigate(['/auth']);
  }

  private setSession(authResult: LoginResponseDTO): void {
    const user: LoginResponseDTO = {
      username: this.extractUsernameFromToken(authResult.token as string),
      userType: authResult.userType,
      token: authResult.token
    };

    localStorage.setItem(this.TOKEN_KEY, authResult.token as string);
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));

    this.currentUserSubject.next(user);
    this.isAuthenticatedSubject.next(true);
  }

  private extractUsernameFromToken(token: string): string {
    try {
      const decoded = atob(token);
      return decoded.split(':')[0];
    } catch {
      return '';
    }
  }

  private getCurrentUser(): LoginResponseDTO | null {
    const userStr = localStorage.getItem(this.USER_KEY);
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch {
        localStorage.removeItem(this.USER_KEY);
      }
    }
    return null;
  }

  private hasValidToken(): boolean {
    const token = localStorage.getItem(this.TOKEN_KEY);
    const user = this.getCurrentUser();
    return !!(token && user);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getCurrentUserValue(): LoginResponseDTO | null {
    return this.currentUserSubject.value;
  }

  isPartner(): boolean {
    return this.getCurrentUserValue()?.userType === 'PARTNER';
  }

  isBackOffice(): boolean {
    return this.getCurrentUserValue()?.userType === 'BO';
  }
}
