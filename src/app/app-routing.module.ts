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

const routes: Routes = [
  {
    path: '',
    component: AuthComponent,
  },
   {
    path: 'home',
    component: HomeComponent,
    canActivate :[AuthGuard],
  },
  {
    path: 'products',
    component: ProductDashboardComponent,
    canActivate :[AuthGuard],
    children: [
      {
        path: 'addProduct',
        component: ProductFormComponent,
      },
      {
        path: ':id',
        component: ProductComponent,
      },
      {
        path: ':id/edit',
        component: ProductFormComponent,
      },
    ],
  },
  {
    path: 'users',
    component: UserDashboardComponent,
    canActivateChild :[AuthGuard],
    children: [
      {
        path: 'addUser',
        component: UserFormComponent,
      },
      {
        path: ':id',
        component: UserComponent,
      },
      {
        path: ':id/edit',
        component: UserFormComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
