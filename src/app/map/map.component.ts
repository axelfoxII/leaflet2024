import { Component, OnInit } from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'app-map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.css']
})
export class MapComponent implements OnInit {
  private map: any;
  private userMarker: L.Marker<any> | undefined;

  ngOnInit(): void {
    this.initMap();
  }

  private initMap(): void {
    // Inicializa el mapa con una vista predeterminada
    this.map = L.map('map').setView([-17.78629, -63.18117], 13);

    // Carga de los tiles del mapa
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(this.map);
  }

  // Función para obtener la geolocalización del usuario
  getLocation(): void {
    if (navigator.geolocation) {
      // Cambiar color del icono
      const myIcon = L.icon({
        iconUrl: './assets/icono/marker-icon2.png',
        iconSize: [25, 41],
      });

      navigator.geolocation.getCurrentPosition((position) => {
        const coords: [number, number] = [position.coords.latitude, position.coords.longitude];

        // Si ya existe un marcador del usuario, lo movemos
        if (this.userMarker) {
          this.userMarker.setLatLng(coords);
        } else {
          // Si no existe, creamos un nuevo marcador que sea "draggable"
          this.userMarker = L.marker(coords, { 
            icon: myIcon, 
            draggable: true // Hacemos que el marcador sea arrastrable
          }).addTo(this.map)
            .bindPopup('¡Estás aquí!')
            .openPopup();
          
          // Evento que detecta cuando el marcador ha sido movido
          this.userMarker.on('dragend', (event) => {
            const marker = event.target;
            const position = marker.getLatLng();
            marker.setLatLng(position).openPopup();
            this.map.setView(position, 21); // Opcional: centrar mapa en nueva posición
            console.log(`Marcador movido a: ${position.lat}, ${position.lng}`);
          });
        }

        // Centramos el mapa en la ubicación del usuario
        this.map.setView(coords, 19);
      }, () => {
        alert('No se pudo obtener la ubicación');
      
      });
    } else {
      alert('Geolocalización no soportada por tu navegador');
    }
  }
}
