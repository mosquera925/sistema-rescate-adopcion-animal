import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css'
})
export class Formulario {

  private http = inject(HttpClient);

  private readonly apiUrl =
    'https://sistema-rescate-adopcion-animal.onrender.com/api/rescates';

  enviando = false;

  reporte = {
    titulo: '',
    categoria: '',
    ubicacion: '',
    fecha: '',
    prioridad: '',
    descripcion: '',
    reportante: ''
  };

  limpiar(): void {
    this.reporte = {
      titulo: '',
      categoria: '',
      ubicacion: '',
      fecha: '',
      prioridad: '',
      descripcion: '',
      reportante: ''
    };
  }

  private convertirEspecie(categoria: string): string {
    const equivalencias: Record<string, string> = {
      'Perro': 'perro',
      'Gato': 'gato',
      'Fauna silvestre': 'fauna-silvestre'
    };

    return equivalencias[categoria] || categoria.toLowerCase();
  }

  enviar(): void {

    if (this.enviando) {
      return;
    }

    const datos = {
      titulo: this.reporte.titulo.trim(),
      especie: this.convertirEspecie(this.reporte.categoria),
      ubicacion: this.reporte.ubicacion.trim(),
      fecha: this.reporte.fecha,
      prioridad: this.reporte.prioridad.toLowerCase(),
      descripcion: this.reporte.descripcion.trim(),
      reportante: this.reporte.reportante.toLowerCase()
    };

    if (
      !datos.titulo ||
      !datos.especie ||
      !datos.ubicacion ||
      !datos.fecha ||
      !datos.prioridad ||
      !datos.descripcion ||
      !datos.reportante
    ) {
      alert('Completa todos los campos antes de registrar el rescate.');
      return;
    }

    this.enviando = true;

    console.log('Datos enviados al backend:', datos);

    this.http.post<any>(this.apiUrl, datos).subscribe({

      next: (respuesta) => {

        console.log('Respuesta del backend:', respuesta);

        alert(
          respuesta.mensaje ||
          '¡Rescate registrado correctamente!'
        );

        this.limpiar();
        this.enviando = false;

      },

      error: (error) => {

        console.error('Error completo al registrar:', error);
        console.error('Respuesta del backend:', error.error);

        const detalle =
          error.error?.error ||
          error.error?.mensaje ||
          error.message ||
          'Error desconocido';

        alert(
          `No se pudo registrar el rescate.\n\nDetalle: ${detalle}\nCódigo HTTP: ${error.status}`
        );

        this.enviando = false;

      }

    });
  }
}