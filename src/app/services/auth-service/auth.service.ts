import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private esBrowser: boolean;
  nombreUsuario = signal<String>('');
  nivel = signal<String>('');

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.esBrowser = isPlatformBrowser(this.platformId);
    
    if (this.esBrowser) {
      const datos = localStorage.getItem('usuario_sesion');
      if (datos) {
        const { nombre, nivel } = JSON.parse(datos);
        this.nombreUsuario.set(nombre);
        this.nivel.set(nivel);
      }
    }
  }
  iniciarSesion(nombre: String, nivel: String) {
    this.nombreUsuario.set(nombre);
    this.nivel.set(nivel);
  }
  
}
