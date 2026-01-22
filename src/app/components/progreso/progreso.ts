import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Boton } from '../boton/boton';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'progreso',
  imports: [MatButtonModule, Boton ],
  templateUrl: './progreso.html',
  styleUrl: './progreso.scss',
})
export class Progreso {
  @Input() title:string='archivo procesado';
  @Input() porcentajeRealizado:number=50;
  @Output() onIncrement = new EventEmitter<void>();
  @Output() onDecrement = new EventEmitter<void>();
  
  uniqueId: string;
  
  constructor() {
    this.uniqueId = uuidv4();
  }
  
  incrementar(): void {
      this.onIncrement.emit();
  }

  decrementar(): void {
      this.onDecrement.emit();
  }
}
