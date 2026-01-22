import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MiPanel } from './components/mi-panel/mi-panel';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,  MiPanel],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('prueba');
  
}