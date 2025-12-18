import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class HomePage {

  nombre_mercaderia: string = '';
  cantidad: number | null = null;
  precio: number | null = null;

  productos: any[] = [];
  totalGeneral: number = 0;

  esCantidadValida: boolean = true;
  esPrecioValido: boolean = true;

  validarNumerico() {
    this.esCantidadValida =
      this.cantidad !== null && !isNaN(this.cantidad);

    this.esPrecioValido =
      this.precio !== null && !isNaN(this.precio);
  }

  agregarMercaderia() {

    this.validarNumerico();

    if (!this.esCantidadValida || !this.esPrecioValido) {
      return;
    }

    const subtotal = this.cantidad! * this.precio!;

    this.productos.push({
      nombre: this.nombre_mercaderia,
      cantidad: this.cantidad,
      precio: this.precio,
      subtotal: subtotal
    });

    this.totalGeneral += subtotal;

    // Limpiar campos
    this.nombre_mercaderia = '';
    this.cantidad = null;
    this.precio = null;
  }
}


