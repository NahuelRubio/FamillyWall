import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SupabaseService } from '../../core/services/supabase.service';
import { BottomNavigationComponent } from '../bottom-navigation/bottom-navigation';
import { HeaderComponent } from '../header/header';
import { SidebarComponent } from '../sidebar/sidebar';

@Component({
  selector: 'app-main-layout',
  imports: [
    RouterOutlet,
    HeaderComponent,
    SidebarComponent,
    BottomNavigationComponent,
  ],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayoutComponent {
  private readonly supabaseService = inject(SupabaseService);

  protected readonly supabaseReady = this.supabaseService.isConfigured;
}
