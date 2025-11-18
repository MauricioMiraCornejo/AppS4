import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DbtaskService } from '../services/dbtask.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  selectedSegment: string = 'mis-datos';
  nombreUsuario: string = '';

  constructor(
    private router: Router,
    private dbtaskService: DbtaskService
  ) {}

  async ngOnInit() {
    // Inicializar base de datos
    await this.dbtaskService.initDatabase();
    
    // Obtener nombre de usuario
    this.nombreUsuario = localStorage.getItem('registeredUser') || 'Usuario';
  }

  segmentChanged(event: any) {
    this.selectedSegment = event.detail.value;
  }

  // Métodos para mostrar el componente correcto
  showMisDatos(): boolean {
    return this.selectedSegment === 'mis-datos';
  }

  showExperienciaLaboral(): boolean {
    return this.selectedSegment === 'experiencia-laboral';
  }

  showCertificaciones(): boolean {
    return this.selectedSegment === 'certificaciones';
  }
}