import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Curso{
  id: number;
  cursoNombre: string;
  docente: string;
  activo: Boolean;
}

@Component({
  selector: 'app-lista-cursos',
  imports: [ CommonModule ],
  templateUrl: './lista-cursos.html',
  styleUrl: './lista-cursos.css',
})
export class ListaCursos {

  @Input() cursos: Curso[] = [];

}
