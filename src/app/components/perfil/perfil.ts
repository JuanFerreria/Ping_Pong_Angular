import { Component, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { User, CambiarDatosJugadorResponse as Modificar } from '../../services/user-service/user.services';

@Component({
  selector: 'app-perfil',
  imports: [ReactiveFormsModule],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil {

  formularioCambiarDatos: FormGroup;
  private readonly _dataService = inject(User);

  constructor(private router: Router) {
    this.formularioCambiarDatos = new FormGroup({
      nombre: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      contrasena: new FormControl('', [Validators.required, Validators.minLength(6), passwordStrengthValidator()]),
      genero: new FormControl('MASCULINO', [Validators.required]),
      nivel: new FormControl('BASICO', [Validators.required])
    });
  }

  onSubmit() {
    const usuarioString = localStorage.getItem('usuario_sesion');

    if (usuarioString) {

      const usuarioObjeto = JSON.parse(usuarioString);

      const nombreGuardado = usuarioObjeto.id;

      const nuevosDatos: Modificar = {
        url: '',
        nombre: this.formularioCambiarDatos.value.nombre,
        email: this.formularioCambiarDatos.value.email,
        contrasena: this.formularioCambiarDatos.value.contrasena,
        genero: this.formularioCambiarDatos.value.genero,
        nivel: this.formularioCambiarDatos.value.nivel
      };

      this._dataService.cambiarDatos(nuevosDatos, nombreGuardado).subscribe({
        next: () => {
          usuarioObjeto.nombre = nuevosDatos.nombre;
          usuarioObjeto.email = nuevosDatos.email;
          usuarioObjeto.genero = nuevosDatos.genero;
          usuarioObjeto.nivel = nuevosDatos.nivel;
          localStorage.setItem('usuario_sesion', JSON.stringify(usuarioObjeto));
          alert('Datos actualizados correctamente.');
          this.router.navigate(['/']);

        },
        error: () => {
          alert('Error al actualizar los datos.');
        }
      });
    } else {
      alert('No se encontró el usuario en sesión. Por favor, inicia sesión nuevamente.');
      this.router.navigate(['/iniciciar-sesion']);
    }
  }

}

export function passwordStrengthValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;

    if (!value) return null;

    const hasUpperCase = /[A-Z]/.test(value);
    const hasLowerCase = /[a-z]/.test(value);
    const hasNumeric = /[0-9]/.test(value);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(value);

    const passwordValid = hasUpperCase && hasLowerCase && hasNumeric && hasSpecialChar;

    return !passwordValid ? { passwordStrength: true } : null;
  };
}
