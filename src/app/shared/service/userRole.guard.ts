import { inject, Inject, Injectable } from '@angular/core';
import {
  ActivatedRoute,
  ActivatedRouteSnapshot,
  CanActivate,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class UserRoleGuard implements CanActivate {
  private _activatedRoute = inject(ActivatedRoute);
  private _authService = inject(AuthService)

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    console.log(route);

    let userRoleArr = route.data['userRoles'];
    let logInUser = this._authService.getUserRole()!;
    
    console.log(userRoleArr);
    

    return userRoleArr.includes(logInUser);
  }
}
