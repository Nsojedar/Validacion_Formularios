import { Component } from '@angular/core';
import { FormularioComponent } from './componentes/formulario/formulario.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormularioComponent],
  template: `<h1>🧾 Formulario con Validaciones</h1>
             <app-formulario></app-formulario>`,
  styleUrls: ['./app.component.css']
})
export class AppComponent {}
