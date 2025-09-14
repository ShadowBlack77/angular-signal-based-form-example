import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {
  apply,
  Control,
  email,
  form,
  maxLength,
  minLength,
  required,
  schema,
  Schema,
  submit
} from '@angular/forms/signals';
import {FormsModule} from '@angular/forms';
import {Auth} from '../../services/auth';
import {catchError, firstValueFrom, from, lastValueFrom, of, tap} from 'rxjs';

interface LoginRequest {
  readonly email: string;
  readonly helperEmail: string;
  readonly password: string;
  readonly isHelperEmail: boolean;
}

const emailSchema: Schema<string> = schema((path) => {
  required(path, {
    message: 'Field is required'
  });
  email(path, {
    message: 'Email is invalid'
  })
});

@Component({
  selector: 'app-login-form',
  imports: [
    FormsModule,
    Control
  ],
  templateUrl: 'login-form.html',
  providers: [
    Auth
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginFrom {

  private readonly authService = inject(Auth);

  protected readonly loginRequest = signal<LoginRequest>({
    email: '',
    helperEmail: '',
    password: '',
    isHelperEmail: false
  });

  protected readonly loginForm = form(this.loginRequest, (path) => {
    apply(path.email, emailSchema);

    required(path.helperEmail, {
      when: (ctx) => ctx.valueOf(path.isHelperEmail) === true,
      message: 'This field is required'
    })

    required(path.password, {
      message: 'This field is required'
    });
    minLength(path.password, 6, {
      message: 'Required minimum length of 6 characters'
    });
    maxLength(path.password, 10, {
      message: 'Maximum length of 10 characters'
    })
  });

  constructor() {
    // this.loginForm.email().value.set('a@a.com');

    // this.loginForm().value.set({
    //   email: 'a@a.com',
    //   password: 'TEST'
    // });
  }

  onSubmit() {
    submit(this.loginForm, async (form) => {
      try {
        await firstValueFrom(
          this.authService.login(form).pipe(
            tap(() => {
              form().reset();
            }),
            catchError((err) => {
              throw err;
            })
          )
        );

        return undefined;
      } catch (err) {
        return [{
          kind: 'server',
          field: form.email,
          message: (err as Error).message
        }]
      }
    }).catch((err) => console.error(err))
  }
}
