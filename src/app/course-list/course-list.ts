import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Curso {
  id: number;
  nombre: string;
  docente: string;
  activo: boolean;
}

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css',
})
export class CourseList {
  @Input() cursos: Curso[] = [];

  cambiarEstado(curso: Curso) {
    curso.activo = !curso.activo;
  }
}
