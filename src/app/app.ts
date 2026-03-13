import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MascotaFormComponent } from './mascotas/mascota-form.component';
import { CitasComponent } from './citas/citas.component';
import { HistorialComponent } from './historial/historial.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MascotaFormComponent,
    CitasComponent,
    HistorialComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {}