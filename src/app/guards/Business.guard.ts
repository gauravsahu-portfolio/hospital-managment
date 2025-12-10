import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class BusinessGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
    const businessId = localStorage.getItem('businessId');

    if (businessId) {
      return true;
    }

    this.router.navigate(['/admin']);
    return false;
  }
}
