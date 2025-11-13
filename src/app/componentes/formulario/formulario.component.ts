import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.css']
})
export class FormularioComponent {
  formulario: FormGroup;

  constructor(private fb: FormBuilder) {
    // Inicializamos el formulario con validaciones
    this.formulario = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      cedula: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      fechaNacimiento: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      pais: ['', Validators.required],
      sexo: ['', Validators.required],
      biografia: ['', [Validators.required, Validators.minLength(100), Validators.maxLength(1000)]],
      terminos: [false, Validators.requiredTrue],
      captcha: ['', [Validators.required, this.validarCaptcha]]
    });
  }

  // Validación personalizada para el captcha
  validarCaptcha(control: any) {
    const valor = parseInt(control.value);
    return valor === 8 ? null : { captchaIncorrecto: true };
  }

  // Enviar datos
  enviarDatos() {
    if (this.formulario.valid) {
      localStorage.setItem('datosFormulario', JSON.stringify(this.formulario.value));
      alert('✅ Formulario enviado correctamente y guardado localmente.');
      this.formulario.reset();
    } else {
      alert('⚠️ Debe completar todos los campos correctamente.');
      this.formulario.markAllAsTouched();
    }
  }

  // Getters para acceder fácilmente en el HTML
  get nombre() { return this.formulario.get('nombre'); }
  get cedula() { return this.formulario.get('cedula'); }
  get fechaNacimiento() { return this.formulario.get('fechaNacimiento'); }
  get correo() { return this.formulario.get('correo'); }
  get pais() { return this.formulario.get('pais'); }
  get sexo() { return this.formulario.get('sexo'); }
  get biografia() { return this.formulario.get('biografia'); }
  get terminos() { return this.formulario.get('terminos'); }
  get captcha() { return this.formulario.get('captcha'); }
}
