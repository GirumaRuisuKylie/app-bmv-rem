import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // 👈 faltaba
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-acceso',
  standalone: true, // 👈 muy importante
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    FontAwesomeModule
  ],
  templateUrl: './acceso.html',
  styleUrls: ['./acceso.css'] // 👈 corregido (era styleUrl, debe ser styleUrls)
})
export class Acceso {
  // aquí va tu lógica (form, funciones, etc.)
}

