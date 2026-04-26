import { environment } from '../../enviroments/environment';

export class ApiConfig {
  static readonly baseUrl = environment.baseUrl;

  static readonly endpoints = {
    auth: {
      login: '/login',
      register: '/register',
    },
  };
}
