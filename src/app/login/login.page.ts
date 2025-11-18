import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DbtaskService } from '../services/dbtask.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {
  username = '';
  password = '';
  message = '';

  constructor(
    private router: Router,
    private dbtaskService: DbtaskService
  ) {}

  async ngOnInit() {
    // Verificar si hay sesión activa
    const activeSession = await this.dbtaskService.getActiveSession();
    if (activeSession) {
      this.router.navigate(['/home']);
    }
  }

  async login() {
    const savedUser = localStorage.getItem('registeredUser');
    const savedPass = localStorage.getItem('registeredPass');

    // Validar con SQLite si está disponible, sino con localStorage
    let isValid = false;
    
    try {
      isValid = await this.dbtaskService.validateUser(this.username, this.password);
    } catch (error) {
      // Fallback a localStorage si SQLite no está disponible
      isValid = this.username === savedUser && this.password === savedPass;
    }

    if (isValid) {
      this.message = '¡Inicio de sesión exitoso!';
      
      // Registrar sesión activa en SQLite
      await this.dbtaskService.registerSession({
        user_name: this.username,
        password: this.password,
        active: 1
      });

      this.router.navigate(['/home']);
    } else {
      this.message = 'Credenciales no válidas!';
    }
  }

  async register() {
    // Guardar en localStorage (compatibilidad)
    localStorage.setItem('registeredUser', this.username);
    localStorage.setItem('registeredPass', this.password);
    localStorage.setItem('fechaRegistro', new Date().toISOString());

    // Guardar en SQLite
    await this.dbtaskService.registerSession({
      user_name: this.username,
      password: this.password,
      active: 1
    });

    this.message = '¡Registro exitoso! Ahora puedes iniciar sesión.';
  }
}