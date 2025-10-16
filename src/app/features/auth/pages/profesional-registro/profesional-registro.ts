import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { cedulaEcuador } from '../../../../shared/validators/ecuador-id.validator';


@Component({
  selector: 'app-registro-profesional',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FontAwesomeModule],
  templateUrl: './profesional-registro.html',
  styleUrls: ['./profesional-registro.css'],
})
export class RegistroProfesionalComponent {
  form: FormGroup;
  showPassword = false;
  faEye = faEye;
  faEyeSlash = faEyeSlash;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      nombre: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[a-zA-ZÀ-ÿ\s]+$/), // Solo letras
        ],
      ],
      apellido: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[a-zA-ZÀ-ÿ\s]+$/), // Solo letras
        ],
      ],
      tipoDocumento: ['', Validators.required, cedulaEcuador], 
      numeroDocumento: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[0-9]{10}$/), // Solo 10 números (cedula)
        ],
      ],
      provincia: ['', Validators.required],
      canton: ['', Validators.required],
      direccion: [''],
      codigoPais: ['+593'],
      telefono: [''],
      email: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/i), // Formato email con dominio válido
        ],
      ],
      password: ['', Validators.required],
      acepto: [false, Validators.requiredTrue],
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    if (this.form.valid) {
      console.log('Formulario enviado:', this.form.value);
    } else {
      console.warn('Formulario inválido');
      this.form.markAllAsTouched();
    }
  }

  cancelar() {
    this.form.reset();
  }

  // ✅ Método para permitir solo números al escribir
  soloNumeros(event: KeyboardEvent) {
    const charCode = event.which ? event.which : event.keyCode;
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  }
}

