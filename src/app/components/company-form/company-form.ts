import {
  ChangeDetectionStrategy,
  Component,
  EnvironmentInjector,
  inject,
  input,
  OnInit, output, runInInjectionContext,
  signal
} from '@angular/core';
import {apply, applyEach, Control, disabled, Field, form, required} from '@angular/forms/signals';
import {CompanyFormState} from '../../models/company-form-state-model';
import {FormsModule} from '@angular/forms';
import {customSchemas} from '../../schemas/custom-schemas';

@Component({
  selector: 'app-company-form',
  templateUrl: 'company-form.html',
  imports: [
    Control,
    FormsModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CompanyForm implements OnInit {

  private readonly injector = inject(EnvironmentInjector);

  protected readonly companyFormState = signal<CompanyFormState>({} as CompanyFormState);
  protected readonly isAddressesSame = signal(false);

  readonly object = input<any | undefined>(undefined);
  readonly filterData = input();
  readonly isPreview = input<boolean | undefined>(false);
  readonly formTitle = input<string>("Formularz");

  readonly formReady = output<any>();

  protected companyForm!: Field<CompanyFormState, string | number>;

  ngOnInit() {
    this.initForm();
    this.formReady.emit(this.companyForm());
  }

  addContactDetails() {
    this.companyFormState.update((prev) => ({
      ...prev,
      contactDetails: [
        ...(prev.contactDetails ?? []),
        {
          email: '',
          phoneNumber: ''
        }
      ]
    }));

    this.buildForm();
  }

  isAddressesAreSame(event: Event) {
    const isChecked = (event.target as HTMLInputElement).checked;

    this.isAddressesSame.set(isChecked);
  }

  onSubmit() {
    let sanitizedValue;

    if (this.isAddressesSame()) {
      const { mailingAddress, ...rest } = this.companyForm().value();

      sanitizedValue = rest;
    } else {
      sanitizedValue = this.companyForm().value();
    }

    console.log(sanitizedValue);
  }

  private initForm() {
    this.companyFormState.update((prev) => ({
      ...prev,
      name: '',
      nip: '',
      statusOfTaxablePerson: '',
      address: {
        country: '',
        postalCode: '',
        city: '',
        street: '',
      },
      mailingAddress: {
        country: '',
        postalCode: '',
        city: '',
        street: '',
      },
      contactDetails: [{
        email: '',
        phoneNumber: ''
      }]
    }));

    if (this.isPreview()) {
      this.companyFormState.update((prev) => {
        return {
          ...prev,
          statusOfTaxablePerson: ''
        }
      })
    }

    this.buildForm();
  }

  private buildForm() {
    runInInjectionContext(this.injector, () => {
      this.companyForm = form(this.companyFormState, (path) => {
        required(path.name, {
          message: 'Field is required'
        });

        apply(path.nip, customSchemas.character512);

        disabled(path.mailingAddress, () => this.isAddressesSame());

        applyEach(path.contactDetails, (path) => {
          required(path.email);
          required(path.phoneNumber);
        })
      });
    })
  }
}
