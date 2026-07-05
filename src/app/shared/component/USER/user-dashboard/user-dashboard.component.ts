import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Iuser } from 'src/app/shared/model/Iuser';
import { UserService } from 'src/app/shared/service/user.service';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss'],
})
export class UserDashboardComponent implements OnInit {
  getAllUsers!: Iuser[];

  constructor(private _userService: UserService , private _router : Router) {}

  ngOnInit(): void {
    this.getAll();
  }

  getAll() {
    this._userService.fetchAllUser().subscribe({
      next: (data) => {
        this.getAllUsers = data;
        this._router.navigate(['users', this.getAllUsers[0].userId]);
      },
      error : err =>{
        console.log(err);
        
      }
    });
  }
}
