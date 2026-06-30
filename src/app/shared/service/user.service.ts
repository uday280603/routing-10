import { Injectable } from '@angular/core';
import { Iuser } from '../model/Iuser';
import { Observable, of } from 'rxjs';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';
import { Ires } from '../model/Ires';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  usersArr : Iuser[]= [
    {
      userName: 'May',
      userId: '125',
      userRole: 'Admin',
      profileDescription: 'Frontend developer with Angular experience.',
      profileImage: 'https://static.vecteezy.com/system/resources/thumbnails/048/216/761/small/modern-male-avatar-with-black-hair-and-hoodie-illustration-free-png.png',
      skills: ['Angular', 'TypeScript', 'HTML', 'CSS'],
      experienceYears: '1 to 3 years',
      isActive: true,
      address: {
        current: {
          city: 'Pune',
          state: 'Maharashtra',
          country: 'India',
          zipcode: '411001'
        },
        permanent: {
          city: 'Pune',
          state: 'Maharashtra',
          country: 'India',
          zipcode: '411001'
        }
      },
      isAddSame: true
    },
    {
      userName: 'Rahul',
      userId: '126',
      userRole: 'Candidate',
      profileDescription: 'Backend developer with Node.js and database experience.',
      profileImage: 'https://static.vecteezy.com/system/resources/thumbnails/024/183/525/small/avatar-of-a-man-portrait-of-a-young-guy-illustration-of-male-character-in-modern-color-style-vector.jpg',
      skills: ['Node.js', 'Express', 'MongoDB', 'REST API'],
      experienceYears: '3 to 5 years',
      isActive: false,
      address: {
        current: {
          city: 'Mumbai',
          state: 'Maharashtra',
          country: 'India',
          zipcode: '400001'
        },
        permanent: {
          city: 'Udgir',
          state: 'Maharashtra',
          country: 'India',
          zipcode: '413517'
        }
      },
      isAddSame: false
    }
  ]

  constructor() { }


  fetchAllUser() :Observable<Iuser[]>{
    return of(this.usersArr)
  }

  fetchUserById(userId : string) : Observable<Iuser>{
    let userObj = this.usersArr.find(u => u.userId === userId)!;
    return of(userObj)

  }

  onCreateUser(newObj : Iuser) : Observable<Ires<Iuser>>{
    this.usersArr.unshift(newObj)
    return of({
      msg : `The user with id ${newObj.userId} is added successfully..!`,
      data : newObj
    })
  }
  onUpdateUser(updatedUser : Iuser) : Observable<Ires<Iuser>>{
    let GETINDEX = this.usersArr.findIndex(p=>p.userId === updatedUser.userId);
    this.usersArr[GETINDEX] = updatedUser;
    return of({
      msg : `The user with id ${updatedUser.userId} is updated successfully..!`,
      data : updatedUser
    })
  }

  onRemove(userId : string) : Observable<Ires<Iuser>>{
    let GETINDEX = this.usersArr.findIndex(u => u.userId === userId);
    let array = this.usersArr.splice(GETINDEX,1);
    return of({
      msg : `The user with id ${userId} i sremoved successfully...!`,
      data : array[0]
    })
  }
}
