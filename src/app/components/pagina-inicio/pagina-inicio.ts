import { Component, OnInit, PLATFORM_ID, inject, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule} from '@angular/router'; // Añadido Router
import { perfil as User } from '../../services/user-service/user.services';
import { Partida, partidaservice} from '../../services/partida-service/partida.service';

@Component({
  selector: 'app-pagina-inicio',
  standalone: true, // Asegúrate de que sea standalone si no usas módulos
  imports: [CommonModule, RouterModule],
  templateUrl: './pagina-inicio.html',
  styleUrl: './pagina-inicio.css',
})
export class PaginaInicio implements OnInit {
  usuario = signal<User | null>(null);
  listaPartidas = signal<Partida[]>([]);

  private readonly _dataService = inject(partidaservice);
  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const datosGuardados = localStorage.getItem('usuario_sesion');
      
      if (datosGuardados && datosGuardados !== 'undefined') {
        try {
          const userObj = JSON.parse(datosGuardados);
          this.usuario.set(userObj); 
          this._dataService.mostrarPartidas(userObj.id).subscribe({
            next: (partidas) => this.listaPartidas.set(partidas),
            error: (err) => console.error('Error al obtener las partidas:', err)
          });
        } catch (e) {
          console.error("Error al leer el perfil del storage", e);
        }
      }
    }
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.clear(); 
      this.usuario.set(null);
      this.listaPartidas.set([]);
    }
  }
}