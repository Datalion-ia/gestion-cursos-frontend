import { Component } from '@angular/core';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { CourseList } from './course-list/course-list';
import { CourseForm } from './course-form/course-form';

interface Curso {
  id: number;
  nombre: string;
  docente: string;
  activo: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Footer, CourseList, CourseForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  cursos: Curso[] = [
    { id: 1, nombre: 'Desarrollo Web Avanzado', docente: 'Joel Barba', activo: true },
    { id: 2, nombre: 'Base de Datos', docente: 'María López', activo: true },
    { id: 3, nombre: 'Programación Móvil', docente: 'Carlos Mora', activo: false },
  ];

  agregarCurso(curso: Curso) {
    this.cursos.push(curso);
  }
}
