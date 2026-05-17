import { Component, inject, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { Marcador, partidaservice } from '../../services/partida-service/partida.service';

@Component({
  selector: 'app-finalizar-partida',
  imports: [ReactiveFormsModule],
  templateUrl: './finalizar-partida.html',
  styleUrl: './finalizar-partida.css',
})
export class FinalizarPartida implements OnInit {

  private readonly _partidaService = inject(partidaservice);

  partidaId!: string | null;
  formularioFinalizarPartida: FormGroup;

  ngOnInit(): void {
    this.partidaId = this.route.snapshot.paramMap.get('id');
  }

  constructor(private route: ActivatedRoute, private router: Router) {
    this.formularioFinalizarPartida = new FormGroup({
      set1Jugador1: new FormControl([Validators.min(0), Validators.max(12)]),
      set1Jugador2: new FormControl([Validators.min(0), Validators.max(12)]),
      set2Jugador1: new FormControl([Validators.min(0), Validators.max(12)]),
      set2Jugador2: new FormControl([Validators.min(0), Validators.max(12)]),
      set3Jugador1: new FormControl([Validators.min(0), Validators.max(12)]),
      set3Jugador2: new FormControl([Validators.min(0), Validators.max(12)])
    });
  }

  onSubmit() {
    if (this.formularioFinalizarPartida.valid && this.partidaId) {
      const marcadores: Marcador[] = [
        {
          puntosJugador1: Number(this.formularioFinalizarPartida.value.set1Jugador1),
          puntosJugador2: Number(this.formularioFinalizarPartida.value.set1Jugador2)
        },
        {
          puntosJugador1: Number(this.formularioFinalizarPartida.value.set2Jugador1),
          puntosJugador2: Number(this.formularioFinalizarPartida.value.set2Jugador2)
        },
        {
          puntosJugador1: Number(this.formularioFinalizarPartida.value.set3Jugador1),
          puntosJugador2: Number(this.formularioFinalizarPartida.value.set3Jugador2)
        }
      ];
      this._partidaService.finalizarPartida(marcadores, this.partidaId).subscribe({
        next: () => {
          this.router.navigate(['/']);
        }
      });
    }
  }
}

