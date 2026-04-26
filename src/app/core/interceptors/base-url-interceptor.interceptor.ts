import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../enviroments/environment';

export const baseUrlInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  // check for relative url

  if (!req.url.startsWith('http')) {
    const clonedRed = req.clone({
      url: `${environment.baseUrl}${req.url}`,
    });

    return next(clonedRed);
  } else {
    return next(req);
  }
};
