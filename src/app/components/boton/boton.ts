import { Component, EventEmitter, Input, Output } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';

@Component({
  selector: 'boton',
  imports: [MatButtonModule],
  templateUrl: './boton.html',
  styleUrl: './boton.scss',
})
export class Boton {
  @Input() funcion:'normal' | 'alternativa' | 'peligrosa'='normal';
  @Input() href:string="";

  @Output() onClick = new EventEmitter<void>();
 
  handleOnClick(): void {
    this.onClick.emit();
  }
}
