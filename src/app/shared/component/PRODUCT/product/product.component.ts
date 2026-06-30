import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Iproduct } from 'src/app/shared/model/Iproduct';
import { ProductService } from 'src/app/shared/service/product.service';
import { GetConfirmComponent } from '../../BASE/get-confirm/get-confirm.component';
import { SnackbarService } from 'src/app/shared/service/snackbar.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss'],
})
export class ProductComponent implements OnInit {
  productId!: string;
  productObj!: Iproduct;

  constructor(
    private _activatedRoute: ActivatedRoute,
    private _productService: ProductService,
    private _matDialog: MatDialog,
    private _router: Router,
    private _snackbar: SnackbarService,
  ) {}

  ngOnInit(): void {
    this.getProduct();
  }

  getProduct() {
    this._activatedRoute.params.subscribe((params: Params) => {
      this.productId = params['id'];
      if (this.productId) {
        this._productService.fetProductById(this.productId).subscribe({
          next: (data) => {
            this.productObj = data;
          },
        });
      }
    });
  }

  onRemoveProduct() {
    let config = new MatDialogConfig();
    config.width = '400px';
    config.disableClose = true;
    config.data = `Are you sure to remove the produxt with id ${this.productId}..?`;
    let _matRef = this._matDialog.open(GetConfirmComponent, config);
    _matRef.afterClosed().subscribe((c) => {
      if (c) {
        this._productService.onRemove(this.productId).subscribe({
          next: (data) => {
            this._snackbar.openSnackbar(data.msg);
            this._router.navigate(['products']);
          },
        });
      }
    });
  }
}
