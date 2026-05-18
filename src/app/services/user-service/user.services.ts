import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class User {
  private readonly _http = inject(HttpClient);
  private readonly _apiUrl = 'http://localhost:8080/jugadores';

  login(email: string, contrasena: string): Observable<InicioSesionResponse> {
    return this._http.post<InicioSesionResponse>(`${this._apiUrl}/login`, { email, contrasena });
  }

  register(datos: JugadorCrearResponse): Observable<void> {
    return this._http.post<void>(`${this._apiUrl}/crear`, datos);
  }

  cambiarDatos(datos: CambiarDatosJugadorResponse, id: string): Observable<void> {
    return this._http.put<void>(`${this._apiUrl}/modificar/${id}`, datos);
  }
}

export interface InicioSesionResponse {
  token: string;
  perfil: perfil;
}

export interface perfil {
  id: String,
  nombre: String,
  email: String,
  perfil: String,
  nivel: String
}


export interface JugadorCrearResponse {
  url: String,
  nombre: String,
  email: String,
  contrasena: String,
  genero: 'MASCULINO' | 'FEMENINO' | 'OTRO' | 'NO_BINARIO',
  nivel: 'BASICO' | 'INTERMEDIO' | 'ALTO'
  admin: Boolean,
}

export interface CambiarDatosJugadorResponse {
  url: String,
  nombre: String,
  email: String,
  contrasena: String,
  genero: 'MASCULINO' | 'FEMENINO' | 'OTRO' | 'NO_BINARIO',
  nivel: 'BASICO' | 'INTERMEDIO' | 'ALTO'
}