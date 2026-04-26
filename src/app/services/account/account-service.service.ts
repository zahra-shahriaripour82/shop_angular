import { HttpClient } from '@angular/common/http';
import { HtmlParser } from '@angular/compiler';
import { inject, Injectable, runInInjectionContext } from '@angular/core';
import { LoginType } from '../../types/account-types/login.type';
import { RegisterType } from '../../types/account-types/register.type';

@Injectable({
  providedIn: 'root',
})
export class AccountServiceService {
  http = inject(HttpClient);

  login(data: LoginType) {}

  register(data: RegisterType) {}
}
