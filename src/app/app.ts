import { Component } from '@angular/core';

import { Header } from './header/header';
import { Formulario } from './formulario/formulario';
import { ListaCursos } from './lista-cursos/lista-cursos';
import { Footer } from './footer/footer';

interface Curso{
  id: number;
  cursoNombre: string;
  docente: string;
  activo: Boolean;
}

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [ Header, Formulario,ListaCursos, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  cursos: Curso[] = [
    {
      id: 1,
      cursoNombre: 'Inteligencia Artificial',
      docente: 'Javier Ruiz',
      activo: true
    },
    {
      id: 2,
      cursoNombre: 'Desarrollo Frontend',
      docente: 'Camila Herrera',
      activo: true
    },
    {
      id: 3,
      cursoNombre: 'Seguridad Informática',
      docente: 'Andrés Molina',
      activo: false
    },
  ];
  agregarNuevoCurso(curso: Curso){
    this.cursos.push(curso);
  }
}
