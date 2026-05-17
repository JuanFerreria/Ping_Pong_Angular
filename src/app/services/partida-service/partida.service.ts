import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class partidaservice {
  private readonly _http = inject(HttpClient);
  private readonly _apiUrl = 'http://localhost:8080/partidas';

  mostrarPartidas(idUsuario: string) {
    return this._http.get<Partida[]>(`${this._apiUrl}/historico/${idUsuario}`);
  }

  crearPartida(idUsuario: String, fechaHora: string, idPareja: string | null) {
    const url = `${this._apiUrl}/crear`;
    const crearPartida = {
      mesaId: '69b840f5a4608031007dda63',
      fechaHora: fechaHora,
      idUsuarioSolicitante: idUsuario,
      idPareja: idPareja
    };
    return this._http.post<void>(url, crearPartida);
  }

  finalizarPartida(marcadores: Marcador[], idPartida: string) {
    const url = `${this._apiUrl}/finalizar/${idPartida}`;
    return this._http.post<void>(url, marcadores);
  }
}

export interface Marcador {
  puntosJugador1: number;
  puntosJugador2: number;
}

export interface Partida {
  id: string;
  mesaId: string | null;
  fechaHora: string;
  idUsuarioSolicitante: string;
  idPareja: string | null;
  estado: 'BUSCANDO_PAREJA' | 'FINALIZADA' | 'EN_PROGRESO' | 'PROGRAMADA';
  marcador: Marcador[] | null;
}

