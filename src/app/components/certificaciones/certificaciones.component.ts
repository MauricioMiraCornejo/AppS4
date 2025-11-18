import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Storage } from '@ionic/storage-angular';

export interface Certificacion {
  nombre: string;
  fechaObtencion: string;
  tieneVencimiento: boolean;
  fechaVencimiento?: string;
}

@Component({
  selector: 'app-certificaciones',
  templateUrl: './certificaciones.component.html',
  styleUrls: ['./certificaciones.component.scss'],
  standalone: false
})
export class CertificacionesComponent implements OnInit {
  certificacionForm: FormGroup;
  certificaciones: Certificacion[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private storage: Storage
  ) {
    this.certificacionForm = this.formBuilder.group({
      nombre: ['', Validators.required],
      fechaObtencion: ['', Validators.required],
      tieneVencimiento: [false],
      fechaVencimiento: ['']
    });
  }

  async ngOnInit() {
    await this.cargarCertificaciones();
  }

  async cargarCertificaciones() {
    const certificacionesGuardadas = await this.storage.get('certificaciones');
    if (certificacionesGuardadas) {
      this.certificaciones = certificacionesGuardadas;
    }
  }

  async guardarCertificacion() {
    if (this.certificacionForm.valid) {
      const nuevaCertificacion: Certificacion = {
        nombre: this.certificacionForm.value.nombre,
        fechaObtencion: this.certificacionForm.value.fechaObtencion,
        tieneVencimiento: this.certificacionForm.value.tieneVencimiento
      };

      if (nuevaCertificacion.tieneVencimiento) {
        nuevaCertificacion.fechaVencimiento = this.certificacionForm.value.fechaVencimiento;
      }

      this.certificaciones.push(nuevaCertificacion);
      await this.storage.set('certificaciones', this.certificaciones);
      
      this.certificacionForm.reset({
        tieneVencimiento: false
      });
    }
  }

  async eliminarCertificacion(index: number) {
    this.certificaciones.splice(index, 1);
    await this.storage.set('certificaciones', this.certificaciones);
  }

  onVencimientoChange(event: any) {
    const tieneVencimiento = event.detail.checked;
    const fechaVencimientoControl = this.certificacionForm.get('fechaVencimiento');
    
    if (tieneVencimiento) {
      fechaVencimientoControl?.setValidators([Validators.required]);
    } else {
      fechaVencimientoControl?.clearValidators();
    }
    fechaVencimientoControl?.updateValueAndValidity();
  }
}