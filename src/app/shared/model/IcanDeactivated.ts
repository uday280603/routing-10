import { Observable } from "rxjs";


export interface IcanDeactive{
    canDeactive : () => boolean | Observable<boolean> | Promise<boolean>
}