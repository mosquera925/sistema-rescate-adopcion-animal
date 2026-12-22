import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';

interface Rescate {
  _id: string;
  titulo: string;
  especie: string;
  ubicacion: string;
  fecha: string;
  prioridad: string;
  descripcion: string;
  reportante: string;
}

@Component({
  selector: 'app-lista',
  standalone: true,
  imports: [RouterLink, DatePipe],
  templateUrl: './lista.html',
  styleUrl: './lista.css'
})
export class Lista implements OnInit {

  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);

  private readonly apiUrl =
    'https://sistema-rescate-adopcion-animal.onrender.com/api/rescates';

  rescates: Rescate[] = [];
  cargando = true;
  error = '';

  ngOnInit(): void {
    this.cargarRescates();
  }

  cargarRescates(): void {
    this.cargando = true;
    this.error = '';

    this.cdr.detectChanges();

    this.http.get<Rescate[]>(this.apiUrl).subscribe({

      next: (respuesta) => {
        if (!Array.isArray(respuesta)) {
          this.rescates = [];
          this.error = 'El servidor devolvió una respuesta inválida.';
        } else {
          this.rescates = respuesta;
          console.log('Rescates recibidos desde MongoDB:', respuesta);
        }

        this.cargando = false;
        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Error al consultar la API:', error);

        this.rescates = [];
        this.cargando = false;

        if (error.status === 0) {
          this.error = 'No se pudo conectar con el servidor.';
        } else {
          this.error = `Error ${error.status}: no se pudieron cargar los reportes.`;
        }

        this.cdr.detectChanges();
      }

    });
  }

  obtenerNombreEspecie(especie: string): string {
    const nombres: Record<string, string> = {
      perro: 'Perro',
      gato: 'Gato',
      'fauna-silvestre': 'Fauna silvestre'
    };

    return nombres[especie] || especie;
  }

  obtenerNombrePrioridad(prioridad: string): string {
    const nombres: Record<string, string> = {
      alta: 'Alta',
      media: 'Media',
      baja: 'Baja'
    };

    return nombres[prioridad] || prioridad;
  }
}