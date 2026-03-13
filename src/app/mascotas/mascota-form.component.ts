import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
 selector: 'app-mascota-form',
 standalone: true,
 imports: [CommonModule, FormsModule],
 templateUrl: './mascota-form.component.html'
})
export class MascotaFormComponent{

 mascota={
  nombre:'',
  especie:'',
  edad:'',
  duenio:''
 }

 mascotas:any[]=[]

 registrar(){

  this.mascotas.push({...this.mascota})

  this.mascota={
   nombre:'',
   especie:'',
   edad:'',
   duenio:''
  }

 }

}