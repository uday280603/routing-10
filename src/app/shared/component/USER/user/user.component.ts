import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Iuser } from 'src/app/shared/model/Iuser';
import { SnackbarService } from 'src/app/shared/service/snackbar.service';
import { UserService } from 'src/app/shared/service/user.service';
import { GetConfirmComponent } from '../../BASE/get-confirm/get-confirm.component';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss'],
})
export class UserComponent implements OnInit {
  userId!: string;
  userObj!: Iuser;
  constructor(
    private _activatedRoute: ActivatedRoute,
    private _userService: UserService,
    private _snackbar: SnackbarService,
    private _matDiloag: MatDialog,
    private _router: Router,
  ) {}

  ngOnInit(): void {
    this.getUserObj();
  }

  getUserObj() {
    this._activatedRoute.params.subscribe((params: Params) => {
      this.userId = params['id'];
      this._userService.fetchUserById(this.userId).subscribe({
        next: (data) => {
          this.userObj = data;
        },
      });
    });
  }

  onremove() {
    let config = new MatDialogConfig();
    config.width = '400px';
    config.disableClose = true;
    config.data = `Are you sure to remove the produxt with id ${this.userId}..?`;
    let _matRef = this._matDiloag.open(GetConfirmComponent, config);
    _matRef.afterClosed().subscribe((c) => {
      if (c) {
        this._userService.onRemove(this.userId).subscribe({
          next: (data) => {
            this._snackbar.openSnackbar(data.msg);
            this._router.navigate(['users']);
          },
        });
      }
    });
  }
}
