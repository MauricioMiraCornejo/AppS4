import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Storage } from '@ionic/storage-angular';
import { DbtaskService } from '../../services/dbtask.service';

@Component({
  selector: 'app-mis-datos',
  templateUrl: './mis-datos.component.html',
  styleUrls: ['./mis-datos.component.scss'],
  standalone: false
})
export class MisDatosComponent implements OnInit {
  usuario: any = {};
  reservasCount: number = 0;

  constructor(
    private router: Router,
    private storage: Storage,
    private dbtaskService: DbtaskService
  ) {}

  async ngOnInit() {
    await this.cargarDatosUsuario();
  }

  async cargarDatosUsuario() {
    const usuarioActual = await this.storage.get('activeSession') || localStorage.getItem('registeredUser');
    const todasReservas = JSON.parse(localStorage.getItem('reservas') || '[]');

    this.usuario = {
      nombre: usuarioActual,
      email: await this.storage.get('userEmail') || localStorage.getItem('userEmail') || 'No especificado',
      fechaRegistro: await this.storage.get('fechaRegistro') || localStorage.getItem('fechaRegistro') || 'Fecha desconocida'
    };

    this.reservasCount = todasReservas.filter(
      (reserva: any) => reserva.usuario === usuarioActual
    ).length;
  }

  async cerrarSesion() {
    const usuarioActual = await this.storage.get('activeSession') || localStorage.getItem('registeredUser');
    
    if (usuarioActual) {
      await this.dbtaskService.updateSessionStatus(usuarioActual, 0);
    }
    
    await this.storage.remove('activeSession');
    localStorage.removeItem('registeredUser');
    localStorage.removeItem('registeredPass');
    
    this.router.navigate(['/login']);
  }

  navegarAReserva() {
    this.router.navigate(['/reserva']);
  }

  navegarAMisReservas() {
    this.router.navigate(['/mis-reservas']);
  }
}