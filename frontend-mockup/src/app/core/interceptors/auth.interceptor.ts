import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler } from '@angular/common/http';

/**
 * Auth Interceptor — Fase 2 ready.
 * Currently a passthrough. Will inject JWT token in Fase 2.
 */
@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<unknown>, next: HttpHandler) {
    // TODO Fase 2: inject Bearer token from AuthService
    // const token = this.authService.getToken();
    // const authReq = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
    return next.handle(req);
  }
}
