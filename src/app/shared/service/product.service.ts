import { Injectable } from '@angular/core';
import { Iproduct } from '../model/Iproduct';
import { Observable, of } from 'rxjs';
import { Ires } from '../model/Ires';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  productArray  : Iproduct[]= [
  {
    "pid": "P1004",
    "productImg": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    "productName": "Apple iPhone 14",
    "canReturn": true,
    "state": "Delivered"
  },
  {
    "pid": "P1005",
    "productImg": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    "productName": "Nike Air Max 270",
    "canReturn": true,
    "state": "Dispatch"
  },
  {
    "pid": "P1006",
    "productImg": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    "productName": "Apple Watch Series 9",
    "canReturn": false,
    "state": "On-Way"
  },
  {
    "pid": "P1007",
    "productImg": "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500",
    "productName": "Sony WH-1000XM5",
    "canReturn": true,
    "state": "Delivered"
  },
  {
    "pid": "P1008",
    "productImg": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    "productName": "JBL Tune 760NC",
    "canReturn": false,
    "state": "Dispatch"
  }
]

  constructor() { }

  fetchAll() : Observable<Iproduct[]>{
    return of(this.productArray)
  }
  fetProductById(pId : string) : Observable<Iproduct>{
    let productObj = this.productArray.find(p => p.pid === pId)!;
    return of(productObj)
  }
  onCreateProduct(productObj : Iproduct) : Observable<Ires<Iproduct>>{
    this.productArray.unshift(productObj);
    return of({
      msg : `The Product with id ${productObj.pid} is added successfully..!`,
      data : productObj

    })

  }

  onUpdateProduct(updatedObj : Iproduct) : Observable<Ires<Iproduct>>{
    let GETINDEX = this.productArray.findIndex(p => p.pid === updatedObj.pid);
    this.productArray[GETINDEX]= updatedObj;
    return of({
      msg : `The product with id ${updatedObj.pid} is updated successfully...!`,
      data : updatedObj
    })

  }

  onRemove(productId : string) :Observable<Ires<Iproduct>>{
    let GETINDEX = this.productArray.findIndex(p => p.pid === productId);
    let array = this.productArray.splice(GETINDEX,1);
    return of({
      msg : `The product with id ${productId} is removed successfully..!`,
      data : array[0]
    })


  }
}
