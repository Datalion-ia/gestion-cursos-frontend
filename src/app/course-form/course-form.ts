import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-course-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './course-form.html',
  styleUrl: './course-form.css',
})
export class CourseForm {
  @Output() cursoAgregado = new EventEmitter<any>();

  nombre = '';
  docente = '';
  activo = true;

  agregarCurso() {
    if (this.nombre.trim() === '' || this.docente.trim() === '') {
      return;
    }

    const nuevoCurso = {
      id: Date.now(),
      nombre: this.nombre,
      docente: this.docente,
      activo: this.activo,
    };

    this.cursoAgregado.emit(nuevoCurso);

    this.nombre = '';
    this.docente = '';
    this.activo = true;
  }
}
