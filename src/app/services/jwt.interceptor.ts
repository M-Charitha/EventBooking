import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from 'src/app/services/auth.service';
@Injectable()
export class JwtInterceptor implements HttpInterceptor {
 constructor(private authService: AuthService) {}
 intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
   const token = this.authService.getToken(); // get token from AuthService
   if (token) {
     // Clone the request and add the Authorization header
     const cloned = req.clone({
       headers: req.headers.set('Authorization', `Bearer ${token}`)
     });
     return next.handle(cloned);
   }
   return next.handle(req); // if no token, continue without modifying request
 }
}