export interface CompanyFormState {
  readonly nip: string;
  readonly name: string;
  readonly statusOfTaxablePerson: string;
  readonly address: {
    readonly country: string;
    readonly postalCode: string;
    readonly city: string;
    readonly street: string;
  }
  readonly mailingAddress : {
    readonly country: string;
    readonly postalCode: string;
    readonly city: string;
    readonly street: string;
  }
  readonly contactDetails: {
    readonly email: string;
    readonly phoneNumber: string;
  }[];
}
