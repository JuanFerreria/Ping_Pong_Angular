import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { partidaservice } from '../../services/partida-service/partida.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-crear-partida',
  imports: [ReactiveFormsModule],
  templateUrl: './crear-partida.html',
  styleUrl: './crear-partida.css',
})
export class CrearPartida {

  private _partidaService = inject(partidaservice);
  formularioPartida: FormGroup;

  constructor(private router: Router) {
    this.formularioPartida = new FormGroup({
      fechaHora: new FormControl('', [Validators.required]),
      idPareja: new FormControl('')
    });
  }

  onSubmit(): void {
    if (this.formularioPartida.valid) {
      const fechaHora = this.formularioPartida.get('fechaHora')?.value;
      const idPareja = this.formularioPartida.get('idPareja')?.value;
      const usuarioString = localStorage.getItem('usuario_sesion') || '';
      const usuarioObjeto = JSON.parse(usuarioString);
      const idUsuario = usuarioObjeto.id || usuarioObjeto.idUsuario || '';

      this._partidaService.crearPartida(idUsuario, fechaHora, idPareja).subscribe({
        next: () => {
          this.router.navigate(['']);
        },
      });
    }
  }
}
