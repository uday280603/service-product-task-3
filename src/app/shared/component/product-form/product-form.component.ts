import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Iproduct } from '../../model/Iproduct';
import { ProductService } from '../../service/product.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss'],
})
export class ProductFormComponent implements OnInit {
  @ViewChild('productName') productName!: ElementRef;
  @ViewChild('productDescription') productDescription!: ElementRef;

  constructor(
    private _productService: ProductService,
    private _snackbar: SnackbarService,
  ) {}

  ngOnInit(): void {}

  onAddProduct() {
    let name: string = this.productName.nativeElement.value;
    let description: string = this.productDescription.nativeElement.value;
    if (name.length > 0 && description.length > 0) {
      let NEW_OBJ: Iproduct = {
        pName: this.productName.nativeElement.value,
        pInfo: this.productDescription.nativeElement.value,
        pId: Date.now().toString(),
        pStatus: 'InProgress',
      };
      this._productService.createNewobj(NEW_OBJ).subscribe({
        next: (data) => {
          this._snackbar.openSnackbar(data.msg);
        },
        error: (err) => {
          this._snackbar.openSnackbar(err);
        },
      });
    }
  }
}
