import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { environment } from 'src/environments/environment.prod';
import { ILoginUser, IRegisterUser } from '../model/auth';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  AUTH_BASE_URL: string = environment.authBaseUrl;

  constructor(private _http: HttpClient) {}
  // fetchPost() : Observable<any>{
  //  return this._http.get(`https://jsonplaceholder.typicode.com/posts`)
  // }

  logOut() : Observable<any>{
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    return of({
      msg : "Logout Successfully..!"
    })
  }

  login(userDetails: ILoginUser): Observable<any> {
    const LOGIN_URL = `${this.AUTH_BASE_URL}/api/auth/login`;
    return this._http.post(LOGIN_URL, userDetails);
  }
  signUp(userDetails: IRegisterUser) : Observable<any> {

    const SIGNUP_URL = `${this.AUTH_BASE_URL}/api/auth/register`;
   return  this._http.post(SIGNUP_URL,userDetails);
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }
  getToken() : string  | null{
   return localStorage.getItem('token');
  }
  saveUserRole(userRole: string) {
    localStorage.setItem('userRole', userRole);
  }

  getUserRole()  : string | null{
   return localStorage.getItem('userRole');
  }
}
