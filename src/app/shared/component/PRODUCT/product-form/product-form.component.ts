import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormControlName,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IcanDeactive } from 'src/app/shared/model/IcanDeactivated';
import { Iproduct } from 'src/app/shared/model/Iproduct';
import { ProductService } from 'src/app/shared/service/product.service';
import { SnackbarService } from 'src/app/shared/service/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss'],
})
export class ProductFormComponent implements OnInit, IcanDeactive {
  productForm!: FormGroup;
  isInEditMode: boolean = false;
  productId!: string;
  productObj!: Iproduct;

  constructor(
    private _productService: ProductService,
    private _snackbar: SnackbarService,
    private _router: Router,
    private _activatedRoute: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.onCreateForm();
    this.onPatchData();
  }

  onCreateForm() {
    this.productForm = new FormGroup({
      productName: new FormControl(null, [Validators.required]),
      productImg: new FormControl(null, [Validators.required]),
      canReturn: new FormControl(null, [Validators.required]),
      state: new FormControl('Dispatch', [Validators.required]),
    });
  }
  onAddProduct() {
    if (this.productForm.valid) {
      let NEW_OBJ: Iproduct = {
        ...this.productForm.value,
        pid: Date.now().toString(),
      };
      this._productService.onCreateProduct(NEW_OBJ).subscribe({
        next: (data) => {
          this._snackbar.openSnackbar(data.msg);
          this._router.navigate(['products']);
        },
      });
    } else {
      this.productForm.markAllAsTouched();
    }
  }

  onPatchData() {
    this.productId = this._activatedRoute.snapshot.paramMap.get('id')!;
    if (this.productId) {
      this.isInEditMode = true;
      this._productService.fetProductById(this.productId).subscribe({
        next: (data) => {
          this.productObj = data;
          this.productForm.patchValue(this.productObj);
        },
      });
    }
  }

  onupdate() {
    if (this.productForm.valid) {
      let UPDATED_OBJ: Iproduct = {
        ...this.productForm.value,
        pid: this.productId
      }
      this._productService.onUpdateProduct(UPDATED_OBJ).subscribe({
        next: (data) => {
          this._snackbar.openSnackbar(data.msg);
          this._router.navigate(['products']);
          this.isInEditMode = false
        },
      });
    } else {
      this.productForm.markAllAsTouched();
    }
  }



      canDeactive(){
    if(this.isInEditMode && this.productForm.dirty){
      return confirm(`Are you sure to discard changes..?`)
    }
    else{
      return true;
    }
  }
}
