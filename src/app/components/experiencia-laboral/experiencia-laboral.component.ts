import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Storage } from '@ionic/storage-angular';

export interface Experiencia {
  empresa: string;
  anoInicio: number;
  actualmenteTrabaja: boolean;
  anoTermino?: number;
  cargo: string;
}

@Component({
  selector: 'app-experiencia-laboral',
  templateUrl: './experiencia-laboral.component.html',
  styleUrls: ['./experiencia-laboral.component.scss'],
  standalone: false
})
export class ExperienciaLaboralComponent implements OnInit {
  experienciaForm: FormGroup;
  experiencias: Experiencia[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private storage: Storage
  ) {
    this.experienciaForm = this.formBuilder.group({
      empresa: ['', Validators.required],
      anoInicio: ['', [Validators.required, Validators.min(1900), Validators.max(new Date().getFullYear())]],
      actualmenteTrabaja: [false],
      anoTermino: [''],
      cargo: ['', Validators.required]
    });
  }

  async ngOnInit() {
    await this.cargarExperiencias();
  }

  async cargarExperiencias() {
    const experienciasGuardadas = await this.storage.get('experienciasLaborales');
    if (experienciasGuardadas) {
      this.experiencias = experienciasGuardadas;
    }
  }

  async guardarExperiencia() {
    if (this.experienciaForm.valid) {
      const nuevaExperiencia: Experiencia = {
        empresa: this.experienciaForm.value.empresa,
        anoInicio: this.experienciaForm.value.anoInicio,
        actualmenteTrabaja: this.experienciaForm.value.actualmenteTrabaja,
        cargo: this.experienciaForm.value.cargo
      };

      if (!nuevaExperiencia.actualmenteTrabaja) {
        nuevaExperiencia.anoTermino = this.experienciaForm.value.anoTermino;
      }

      this.experiencias.push(nuevaExperiencia);
      await this.storage.set('experienciasLaborales', this.experiencias);
      
      this.experienciaForm.reset({
        actualmenteTrabaja: false
      });
    }
  }

  async eliminarExperiencia(index: number) {
    this.experiencias.splice(index, 1);
    await this.storage.set('experienciasLaborales', this.experiencias);
  }

  onTrabajaActualChange(event: any) {
    const actualmenteTrabaja = event.detail.checked;
    const anoTerminoControl = this.experienciaForm.get('anoTermino');
    
    if (actualmenteTrabaja) {
      anoTerminoControl?.clearValidators();
    } else {
      anoTerminoControl?.setValidators([Validators.required, Validators.min(1900)]);
    }
    anoTerminoControl?.updateValueAndValidity();
  }
}