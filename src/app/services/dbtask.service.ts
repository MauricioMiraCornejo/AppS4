import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { Platform } from '@ionic/angular';

export interface SesionData {
  user_name: string;
  password: string;
  active: number;
}

@Injectable({
  providedIn: 'root'
})
export class DbtaskService {
  private database: any;

  constructor(
    private storage: Storage,
    private platform: Platform
  ) {
    this.initStorage();
  }

  async initStorage() {
    await this.storage.create();
  }

  // Función que setea un objeto SQLiteObject (simulado para web)
  setDatabase(db: any) {
    this.database = db;
  }

  // Función que genera las tablas necesarias (simulado para web)
  async createTables(): Promise<void> {
    try {
      console.log('Tablas creadas exitosamente (simulado para web)');
    } catch (error) {
      console.error('Error creando tablas:', error);
    }
  }

  // Función que consulta si existe alguna sesión activa
  async getActiveSession(): Promise<SesionData | null> {
    try {
      const activeSession = await this.storage.get('activeSession');
      if (activeSession) {
        return {
          user_name: activeSession,
          password: '',
          active: 1
        };
      }
      return null;
    } catch (error) {
      console.error('Error consultando sesión activa:', error);
      return null;
    }
  }

  // Función que valida la existencia de un usuario que inicia sesión
  async validateUser(username: string, password: string): Promise<boolean> {
    try {
      const savedUser = localStorage.getItem('registeredUser');
      const savedPass = localStorage.getItem('registeredPass');
      return username === savedUser && password === savedPass;
    } catch (error) {
      console.error('Error validando usuario:', error);
      return false;
    }
  }

  // Función que permite el registro de una sesión
  async registerSession(userData: SesionData): Promise<boolean> {
    try {
      // Guardar en Ionic Storage
      await this.storage.set('activeSession', userData.user_name);
      
      // Guardar en localStorage para compatibilidad
      localStorage.setItem('registeredUser', userData.user_name);
      localStorage.setItem('registeredPass', userData.password);
      localStorage.setItem('fechaRegistro', new Date().toISOString());
      
      return true;
    } catch (error) {
      console.error('Error registrando sesión:', error);
      return false;
    }
  }

  // Función que permite actualizar el estado de active de una sesión
  async updateSessionStatus(username: string, active: number): Promise<boolean> {
    try {
      if (active === 0) {
        // Remover de Ionic Storage al cerrar sesión
        await this.storage.remove('activeSession');
      } else {
        await this.storage.set('activeSession', username);
      }
      
      return true;
    } catch (error) {
      console.error('Error actualizando estado de sesión:', error);
      return false;
    }
  }

  // Función para inicializar la base de datos (simulado para web)
  async initDatabase(): Promise<void> {
    try {
      await this.platform.ready();
      console.log('Base de datos inicializada correctamente (simulado para web)');
    } catch (error) {
      console.error('Error inicializando base de datos:', error);
    }
  }
}