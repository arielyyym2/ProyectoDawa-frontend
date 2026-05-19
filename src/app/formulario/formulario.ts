import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulario',
  standalone:true,
  imports: [ FormsModule ],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
  @Output() cursoAgregado = new EventEmitter<any>();

  cursoNombre = '';
  docente = '';
  activo = true;

  agregarCurso() {

    if (
      this.cursoNombre.trim() === '' ||
      this.docente.trim() === ''
    ) {
      return;
    }

    const nuevoCurso = {
      id: Date.now(),
      cursoNombre: this.cursoNombre,
      docente: this.docente,
      activo: this.activo,
    };

    this.cursoAgregado.emit(nuevoCurso);

    this.cursoNombre = '';
    this.docente = '';
    this.activo = true;

  }
}
