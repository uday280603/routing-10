import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  Validators,
  ɵInternalFormsSharedModule,
} from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/shared/service/auth.service';
import { SnackbarService } from 'src/app/shared/service/snackbar.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss'],
})
export class AuthComponent implements OnInit {
  allReadyHasAccount: boolean = false;
  signUpForm!: FormGroup;
  loginForm!: FormGroup;

  constructor(
    private _authService: AuthService,
    private _snackbar: SnackbarService,
    private _router: Router,
  ) {}

  ngOnInit(): void {
    this.onCreateSignUpForm();
    this.onCreateLogInForm();
  }

  onCreateSignUpForm() {
    this.signUpForm = new FormGroup({
      email: new FormControl(null, [Validators.required]),
      password: new FormControl(null, [Validators.required]),
      userRole: new FormControl(null, [Validators.required]),
    });
  }

  onCreateLogInForm() {
    this.loginForm = new FormGroup({
      email: new FormControl(null, [Validators.required]),
      password: new FormControl(null, [Validators.required]),
    });
  }

  onLogin() {
    if (this.loginForm.valid) {
      let details = this.loginForm.value;
      console.log(details);
      this._authService.login(details).subscribe({
        next: (data) => {
          console.log(data);
          this._snackbar.openSnackbar(data.message);
          this._authService.saveToken(data.token);
          this._authService.saveUserRole(data.userRole);
          this._router.navigate(['home']);
        },
        error: (err) => {
          this._snackbar.openSnackbar(err.error.message);
          console.log(err);
        },
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }

  onSignUp() {
    if (this.signUpForm.valid) {
      let userDetaiils = this.signUpForm.value;
      this._authService.signUp(userDetaiils).subscribe({
        next: (data) => {
          console.log(data);
          this._snackbar.openSnackbar(data.message);
          this.allReadyHasAccount = true;
        },
        error: (err) => {
          this._snackbar.openSnackbar(err.message);
          console.log(err);
        },
      });
    } else {
      this.signUpForm.markAllAsTouched();
    }
  }
}
