import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private storage: Storage,
    private router: Router
  ) {}

  async canActivate(): Promise<boolean> {
    const isAuthenticated = await this.checkAuthentication();
    
    if (!isAuthenticated) {
      this.router.navigate(['/login']);
      return false;
    }
    
    return true;
  }

  private async checkAuthentication(): Promise<boolean> {
    try {
      // Verificar en Ionic Storage primero
      const activeSession = await this.storage.get('activeSession');
      if (activeSession) {
        return true;
      }

      // Verificar en localStorage como fallback
      const savedUser = localStorage.getItem('registeredUser');
      return !!savedUser;
    } catch (error) {
      console.error('Error checking authentication:', error);
      return false;
    }
  }
}