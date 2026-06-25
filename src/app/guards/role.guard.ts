import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { Role } from '../models';

export const roleGuard: CanActivateFn = (route, state) => {
  const userService = inject(UserService)
  const router = inject(Router)
  const userRole = userService.currentUser()?.role

  const allowRoles = route.data['roles'] as Role []
  if (userRole && allowRoles.includes(userRole))
    return true;
  router.navigate(['/']);
  return false;
};
