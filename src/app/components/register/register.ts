import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { Router } from '@angular/router';
import { User, JugadorCrearResponse as Usuario } from '../../services/user-service/user.services';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})

export class Register {

  private readonly _dataService = inject(User);

  formularioRegistro: FormGroup;

  constructor(private router: Router) {
    this.formularioRegistro = new FormGroup({
      nombreCompleto: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      contrasena: new FormControl('', [Validators.required, Validators.minLength(6), passwordStrengthValidator()]),
      confirmarContrasena: new FormControl('', [Validators.required, confirmPasswordValidator()]),
      genero: new FormControl('MASCULINO', [Validators.required]),
      nivel: new FormControl('BASICO', [Validators.required])
    });
  }

  onSubmit() {
    const jugadorCrearResponse: Usuario = {
      url: '',
      nombre: this.formularioRegistro.value.nombreCompleto,
      email: this.formularioRegistro.value.email,
      contrasena: this.formularioRegistro.value.contrasena,
      genero: this.formularioRegistro.value.genero,
      nivel: this.formularioRegistro.value.nivel,
      admin: false
    }
    this._dataService.register(jugadorCrearResponse).subscribe({
      next: () => {
        alert('Registro exitoso. Por favor, inicia sesión.');
        this.router.navigate(['/iniciciar-sesion']);
      }
    });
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

export function confirmPasswordValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const formGroup = control.parent;
    if (!formGroup) return null;

    const password = formGroup.get('contrasena')?.value;
    const confirmarContrasena = formGroup.get('confirmarContrasena')?.value;

    return password === confirmarContrasena ? null : { confirmPassword: true };
  };
}