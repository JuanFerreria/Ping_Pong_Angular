import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from '../../services/user-service/user.services';
import { AuthService } from '../../services/auth-service/auth.service';


@Component({
  selector: 'app-iniciciar-sesion',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './iniciciar-sesion.html',
  styleUrl: './iniciciar-sesion.css',
})
export class IniciciarSesion {

  formularioLogin: FormGroup;
  private readonly _dataService = inject(User);
   private readonly _authService = inject(AuthService);

  constructor(private router: Router) {
    this.formularioLogin = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      contrasena: new FormControl('', [Validators.required])
    });
  }

onSubmit(): void {
  if (this.formularioLogin.valid) {
    const { email, contrasena } = this.formularioLogin.value; 

    this._dataService.login(email, contrasena).subscribe({
      next: (response) => {
        localStorage.setItem('token', response.token);

        if (response.perfil) {
          localStorage.setItem('usuario_sesion', JSON.stringify(response.perfil));
          this._authService.iniciarSesion(response.perfil.nombre, response.perfil.nivel);
        }

        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Error al iniciar sesión:', err);
      }
    });
  }
}
}
