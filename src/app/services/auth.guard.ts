import { CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  console.log("im in too");
  return !! localStorage.getItem('auth_token');
};
