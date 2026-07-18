import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-bottom-navigation',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './bottom-navigation.html',
  styleUrl: './bottom-navigation.scss',
})
export class BottomNavigationComponent {
  protected readonly links = [
    { label: 'Inicio', path: '/inicio' },
    { label: 'Calendario', path: '/calendario' },
    { label: 'Tareas', path: '/tareas' },
    { label: 'Compra', path: '/compra' },
    { label: 'Familia', path: '/familia' },
  ];
}
