import { Component, PLATFORM_ID, Inject, signal, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from "@angular/router";
import { isPlatformBrowser } from '@angular/common';
import { AuthService } from '../../services/auth-service/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterOutlet, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})

export class Navbar {

  private authService = inject(AuthService);

  
  nombreUsuario = this.authService.nombreUsuario;


  cerrarSesion(event: Event) {
    event.preventDefault();
    localStorage.clear();
    this.nombreUsuario.set('');
    window.location.reload();
  }
}
