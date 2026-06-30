import { getCurrencySymbol } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Iproduct } from 'src/app/shared/model/Iproduct';
import { ProductService } from 'src/app/shared/service/product.service';
import { AppRoutingModule } from "src/app/app-routing.module";
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss'],

})
export class ProductDashboardComponent implements OnInit {
  getAllProductsData !: Iproduct[];

  constructor(private _productService : ProductService ,
    private _router : Router
  ) { }

  ngOnInit(): void {
    this.getAllData()
  }


  getAllData(){
    this._productService.fetchAll().subscribe({
      next : data =>{
        this.getAllProductsData = data
        this._router.navigate(['/products',this.getAllProductsData[0].pid])


      }
    })


  }
}
