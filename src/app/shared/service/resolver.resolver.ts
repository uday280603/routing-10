import { inject, Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from "@angular/router";
import { Observable } from "rxjs";
import { Iuser } from "../model/Iuser";
import { UserService } from "./user.service";




@Injectable({
    providedIn :'root'
})
export class ResolverService implements Resolve<Iuser[]>{

    private _userService  = inject(UserService)

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Iuser[] | Observable<Iuser[]> | Promise<Iuser[]> {
        return this._userService.fetchAllUser()
    }



}