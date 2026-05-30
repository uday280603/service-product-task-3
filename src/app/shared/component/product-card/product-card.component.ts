import { Component, Input, OnInit } from '@angular/core';
import { Iproduct } from '../../model/Iproduct';
import { ProductService } from '../../service/product.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss'],
})
export class ProductCardComponent implements OnInit {
  @Input() productObj!: Iproduct;
  constructor(private _productservice : ProductService , private _snackbar : SnackbarService) {}

  ngOnInit(): void {}

  onUpdateStatus(
    updateObj: Iproduct,
    status: 'InProgress' | 'Dispatched' | 'Delivered',
  ) {
    let UPDATED_OBJ: Iproduct = {
      pName: this.productObj.pName,
      pInfo: this.productObj.pInfo,
      pId: this.productObj.pId,
      pStatus: status,
    };
    this._productservice.onUpdatedProductObj(UPDATED_OBJ)
    .subscribe({
      next : data =>{
        this._snackbar.openSnackbar(data.msg)

      }
    })

  }
}
