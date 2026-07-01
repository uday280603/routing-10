import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NavbarComponent } from './shared/component/BASE/navbar/navbar.component';
import { HomeComponent } from './shared/component/BASE/home/home.component';
import { GetConfirmComponent } from './shared/component/BASE/get-confirm/get-confirm.component';
import { ProductDashboardComponent } from './shared/component/PRODUCT/product-dashboard/product-dashboard.component';
import { ProductComponent } from './shared/component/PRODUCT/product/product.component';
import { ProductFormComponent } from './shared/component/PRODUCT/product-form/product-form.component';
import { UserDashboardComponent } from './shared/component/USER/user-dashboard/user-dashboard.component';
import { UserComponent } from './shared/component/USER/user/user.component';
import { UserFormComponent } from './shared/component/USER/user-form/user-form.component';
import { MaterialModule } from './shared/component/module/material.module';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthComponent } from './shared/component/AUTH/auth/auth.component';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HomeComponent,
    GetConfirmComponent,
    ProductDashboardComponent,
    ProductComponent,
    ProductFormComponent,
    UserDashboardComponent,
    UserComponent,
    UserFormComponent,
    AuthComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MaterialModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
