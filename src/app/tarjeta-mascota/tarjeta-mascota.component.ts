import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Dog } from '../mascota.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tarjeta-mascota',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tarjeta-mascota.component.html',
  styleUrls: ['./tarjeta-mascota.component.css']
})
export class TarjetaMascotaComponent {
  @Input() dog!: Dog;
  @Input() isSelected: boolean = false;
  @Output() dogSelected = new EventEmitter<Dog>();

  onCardClick(): void {
    this.dogSelected.emit(this.dog);
  }

  onImageError(event: any): void {
    // Imagen de respaldo si falla la carga
    event.target.src = 'https://via.placeholder.com/300x200/cccccc/666666?text=Sin+Imagen';
  }
}