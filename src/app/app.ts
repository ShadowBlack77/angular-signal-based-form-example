import {Component, inject} from '@angular/core';
import {CompanyForm} from './components/company-form/company-form';
import {MatDialog} from '@angular/material/dialog';
import {FormModal} from './components/modals/form-modal/form-modal';
import {ProductForm} from './components/product-form/product-form';
import {LoginFrom} from './components/login-form/login-form';

@Component({
  selector: 'app-root',
  imports: [
    CompanyForm,
    LoginFrom
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  private readonly matDialog = inject(MatDialog);

  addProduct() {
    if (!this.matDialog.openDialogs.length) {
      const component = FormModal.open<any, typeof ProductForm, any>(this.matDialog, {}, {
        component: ProductForm
      });

      component
        .componentInstance
        .submitted
        .subscribe((result) => {
          console.log(result())
        })
    } else {
      this.matDialog.closeAll();
    }
  }
}
