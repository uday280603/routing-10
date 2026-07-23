import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { IcanDeactive } from 'src/app/shared/model/IcanDeactivated';
import { Iuser } from 'src/app/shared/model/Iuser';
import { SnackbarService } from 'src/app/shared/service/snackbar.service';
import { UserService } from 'src/app/shared/service/user.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss'],
})
export class UserFormComponent implements OnInit , IcanDeactive {
  userId!: string;
  userobj!: Iuser;
  userForm!: FormGroup;
  isInEditMode: boolean = false;

  constructor(
    private _userService: UserService,
    private _snackbar: SnackbarService,
    private _router: Router,
    private _activatedRoute: ActivatedRoute,
  ) {}


  ngOnInit(): void {
    this.onCreate();
    this.onAddSkill();
    this.onCheckboxValid();
    this.c['isAddSame'].valueChanges.subscribe((val) => {
      let currentAddress = this.c['address'].get('current')?.value;
      if (val) {
        this.c['address'].get('permanent')?.patchValue(currentAddress);
        this.c['address'].get('permanent')?.disable();
      }
      else{
        this.c['address'].get('permanent')?.enable();

      }
    });
    this.onLoadData();
  }

  onCheckboxValid() {
    this.c['address'].get('current')?.valueChanges.subscribe((val) => {
      if (this.c['address'].get('current')?.valid) {
        this.c['isAddSame'].enable();
      } else {
        this.c['isAddSame'].disable();
      }
    });
  }
  onCreate() {
    this.userForm = new FormGroup({
      userName: new FormControl(null, [Validators.required]),
      userRole: new FormControl(null, [Validators.required]),
      profileDescription: new FormControl(null, [Validators.required]),
      profileImage: new FormControl(null, [Validators.required]),
      skills: new FormArray([]),
      experienceYears: new FormControl(null, [Validators.required]),
      isActive: new FormControl(true),
      address: new FormGroup({
        current: new FormGroup({
          city: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          country: new FormControl(null, [Validators.required]),
          zipcode: new FormControl(null, [Validators.required]),
        }),
        permanent: new FormGroup({
          city: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          country: new FormControl(null, [Validators.required]),
          zipcode: new FormControl(null, [Validators.required]),
        }),
      }),
      isAddSame: new FormControl({ value: false, disabled: true }),
    });
  }
  get c() {
    return this.userForm.controls;
  }

  get skillArr() {
    return this.userForm.get('skills') as FormArray;
  }

  onAddSkill() {
    if (this.skillArr.length < 3 && this.skillArr.valid) {
      let skill = new FormControl(null, [Validators.required]);
      this.skillArr.push(skill);
    }
  }
  onRemoveSkill(i: number) {
    this.skillArr.removeAt(i);
  }

  onAddUser() {
    if (this.userForm.valid) {
      let NEW_OBJ: Iuser = {
        ...this.userForm.value,
        userId: Date.now().toString(),
      };
      this._userService.onCreateUser(NEW_OBJ).subscribe({
        next: (data) => {
          this._snackbar.openSnackbar(data.msg);
          this._router.navigate(['users']);
        },
      });
    } else {
      this.userForm.markAllAsTouched();
    }
    console.log(this.userForm);
  }

  onLoadData() {
    this.userId = this._activatedRoute.snapshot.paramMap.get('id')!;
    if (this.userId) {
      this.isInEditMode = true;
      this._userService.fetchUserById(this.userId).subscribe({
        next: (data) => {
          this.userobj = data;
          this.skillArr.clear();
          this.userobj.skills.forEach((s) => {
            let skills = new FormControl(null, [Validators.required]);
            this.skillArr.push(skills);
          });
          this.userForm.patchValue(this.userobj);
        },
      });
    }
  }

  onUpdateUser() {
    if (this.userForm.valid) {
      let UPDATED_OBJ: Iuser = {
        ...this.userForm.value,
        userId: this.userId,
      };
      this._userService.onUpdateUser(UPDATED_OBJ).subscribe({
        next: (data) => {
          this._snackbar.openSnackbar(data.msg);
          this._router.navigate(['users']);
          this.isInEditMode = false
        },
      });
    } else {
      this.userForm.markAllAsTouched();
    }
  }

    canDeactive(){
    if(this.isInEditMode && this.userForm.dirty){
      return confirm(`Are you sure to discard changes..?`)
    }
    else{
      return true;
    }
  }
}
