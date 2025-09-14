import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable()
export class Auth {

  private readonly httpClient = inject(HttpClient);

  login(form: any): Observable<any> {
    return this.httpClient.put('https://dummyjson.com/users/2', form().value());
  }
}
