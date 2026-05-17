import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./components/navbar/navbar";
import { Footer } from "./components/footer/footer";
import { CrearPartida } from './components/crear-partida/crear-partida';
import { FinalizarPartida } from './components/finalizar-partida/finalizar-partida';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, CrearPartida, FinalizarPartida],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Proyecto-Ping-Pong');
}
