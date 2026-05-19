import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  mostrarMensaje = true;
  titulo = 'Gestion de Cursos';
  descripcion = 'Sistema de gestion de materias sobre la carrera de ingenería en software'
}
