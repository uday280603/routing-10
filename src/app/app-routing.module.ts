import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductDashboardComponent } from './shared/component/PRODUCT/product-dashboard/product-dashboard.component';
import { HomeComponent } from './shared/component/BASE/home/home.component';
import { UserDashboardComponent } from './shared/component/USER/user-dashboard/user-dashboard.component';
import { ProductComponent } from './shared/component/PRODUCT/product/product.component';
import { ProductFormComponent } from './shared/component/PRODUCT/product-form/product-form.component';
import { UserComponent } from './shared/component/USER/user/user.component';
import { UserFormComponent } from './shared/component/USER/user-form/user-form.component';
import { AuthComponent } from './shared/component/AUTH/auth/auth.component';
import { AuthGuard } from './shared/service/auth.gaurd';
import { UserRoleGuard } from './shared/service/userRole.guard';
import { CanDeactiveGuard } from './shared/service/can-deactive.guard';
import { ResolverService } from './shared/service/resolver.resolver';

const routes: Routes = [
  {
    path: '',
    component: AuthComponent,
  },
  {
    path: 'home',
    component: HomeComponent,
    data: {
      userRoles: ['admin', 'buyer', 'superAdmin'],
    },
    canActivate: [AuthGuard , UserRoleGuard],
  },
  {
    path: 'products',
    component: ProductDashboardComponent,
    title: 'products',
    data: {
      userRoles: ['admin', 'superAdmin','buyer'],
    },
    canActivate :[AuthGuard ,UserRoleGuard],
    children: [
      {
        path: 'addProduct',
        component: ProductFormComponent,
        canDeactivate :[CanDeactiveGuard]
      },
      {
        path: ':id',
        component: ProductComponent,
      },
      {
        path: ':id/edit',
        component: ProductFormComponent,
        canDeactivate :[CanDeactiveGuard]
      },
    ],
  },
  {
    path: 'users',
    component: UserDashboardComponent,
    canActivate: [AuthGuard , UserRoleGuard],
    title: 'users',
    data: {
      userRoles: ['superAdmin'],
    },
    resolve :{
      users : ResolverService
    },
    children: [
      {
        path: 'addUser',
        component: UserFormComponent,
        canDeactivate :[CanDeactiveGuard]
      },
      {
        path: ':id',
        component: UserComponent,
      },
      {
        path: ':id/edit',
        component: UserFormComponent,
        canDeactivate :[CanDeactiveGuard]
      },
    ],
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
