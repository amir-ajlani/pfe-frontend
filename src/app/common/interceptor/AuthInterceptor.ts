import { Injectable } from '@angular/core';
import {HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse} from '@angular/common/http';
import {catchError, Observable, throwError} from 'rxjs';
import { Configuration } from "../../api/configuration";
import {AuthControllerService} from "../../api/service/authController.service";

@Injectable({
  providedIn: 'root'
})
export class AuthInterceptor implements HttpInterceptor {
  constructor(private config: Configuration,private authService:AuthControllerService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = typeof this.config.accessToken === 'function'
      ? this.config.accessToken()
      : this.config.accessToken;
    console.log(token)
    if (token) {
      req = req.clone({
        setHeaders: { Authorization: `Bearer ${token}` }
      });
    }

    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          // Token is invalid or expired, logout the user
          this.authService.logout();
        }
        return throwError(() => error);
      })
    );
  }
}
