import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class SidebarComponent {
  protected readonly links = [
    { label: 'Inicio', path: '/inicio' },
    { label: 'Calendario', path: '/calendario' },
    { label: 'Tareas', path: '/tareas' },
    { label: 'Compra', path: '/compra' },
    { label: 'Familia', path: '/familia' },
  ];
}
