import {
  ChangeDetectionStrategy,
  Component,
  EnvironmentInjector,
  inject, input,
  OnInit, output,
  runInInjectionContext,
  signal
} from '@angular/core';
import {ProductFormState} from '../../models/product-form-state-model';
import {Control, Field, form} from '@angular/forms/signals';

@Component({
  selector: 'app-product-form',
  templateUrl: 'product-form.html',
  imports: [
    Control
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductForm implements OnInit {

  private readonly injector = inject(EnvironmentInjector);

  protected readonly productFormState = signal<ProductFormState>({} as ProductFormState);

  readonly object = input<any | undefined>(undefined);
  readonly filterData = input();
  readonly isPreview = input<boolean | undefined>(false);
  readonly formTitle = input<string>("Formularz");

  readonly formReady = output<any>();

  protected productForm!: Field<ProductFormState, string | number>;

  ngOnInit() {
    this.initForm();
    this.formReady.emit(this.productForm());
  }

  private initForm() {
    this.productFormState.update((prev) => ({
      ...prev,
      name: '',
      category: '',
      price: 0.00,
    }))

    this.formBuilder();
  }

  private formBuilder() {
    runInInjectionContext(this.injector, () => {
      this.productForm = form(this.productFormState);
    })
  }
}
