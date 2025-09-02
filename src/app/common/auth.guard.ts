import { inject } from '@angular/core';
import {ActivatedRouteSnapshot, Router, RouterStateSnapshot} from '@angular/router';
import { CanActivateFn } from '@angular/router';
import { AuthControllerService} from "../api/service/authController.service";

import { firstValueFrom } from 'rxjs';

export const authGuard: CanActivateFn = async (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const authService = inject(AuthControllerService);
  const router = inject(Router);

  const isAuthenticated = await firstValueFrom(authService.isAuthenticated$);

  if (!isAuthenticated) {
    // Non authentifié → redirection login
    return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
  }

  // Vérification des rôles si définis sur la route
  const allowedRoles: string[] = route.data['roles'];
  if (allowedRoles && allowedRoles.length > 0) {
    const user = authService.getCurrentUserValue();

    if (!user || !allowedRoles.includes(<string>user.userType)) {
      // Utilisateur connecté mais rôle non autorisé → redirection unauthorized
      return router.createUrlTree(['/login/unauthorized']);
    }
  }

  return true;
};
