import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
 selector: 'app-citas',
 standalone: true,
 imports: [CommonModule],
 templateUrl: './citas.component.html'
})
export class CitasComponent{

 citas=[
  {fecha:'2026-03-15', mascota:'Firulais'},
  {fecha:'2026-03-16', mascota:'Michi'}
 ]

}