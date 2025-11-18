import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-mi-perfil',
  templateUrl: './mi-perfil.page.html',
  styleUrls: ['./mi-perfil.page.scss'],
  standalone: false,
})
export class MiPerfilPage implements OnInit {
  usuario: any = {};
  reservasCount: number = 0;
  profileForm: FormGroup;

  constructor(
    private router: Router,
    private formBuilder: FormBuilder
  ) {
    this.profileForm = this.formBuilder.group({
      email: ['', [Validators.email]]
    });
  }

  ngOnInit() {
    this.cargarDatosUsuario();
  }

  cargarDatosUsuario() {
    const usuarioActual = localStorage.getItem('registeredUser');
    const todasReservas = JSON.parse(localStorage.getItem('reservas') || '[]');

    this.usuario = {
      nombre: usuarioActual,
      email: localStorage.getItem('userEmail') || '',
      fechaRegistro: localStorage.getItem('fechaRegistro') || new Date().toISOString()
    };

    this.reservasCount = todasReservas.filter(
      (reserva: any) => reserva.usuario === usuarioActual
    ).length;

    this.profileForm.patchValue({
      email: this.usuario.email
    });
  }

  actualizarPerfil() {
    if (this.profileForm.valid) {
      localStorage.setItem('userEmail', this.profileForm.value.email);
      alert('Perfil actualizado correctamente');
    }
  }

  irAHome() {
    this.router.navigate(['/home']);
  }
}