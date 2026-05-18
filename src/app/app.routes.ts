import { Routes } from '@angular/router';
import { Register } from './components/register/register';
import { IniciciarSesion } from './components/iniciciar-sesion/iniciciar-sesion';
import { PaginaInicio } from './components/pagina-inicio/pagina-inicio';
import { CrearPartida } from './components/crear-partida/crear-partida';
import { FinalizarPartida } from './components/finalizar-partida/finalizar-partida';
import { Perfil } from './components/perfil/perfil';

export const routes: Routes = [
  { path: 'login', component: Register },  
  { path: 'iniciciar-sesion', component: IniciciarSesion },
  { path: 'crear-partida', component: CrearPartida },
  { path: 'finalizar-partida/:id', component: FinalizarPartida },
  { path: 'perfil', component: Perfil },
  { path: '', component: PaginaInicio }

];
