import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { RouterOutlet } from '@angular/router';
import { ToastComponent } from './toast/toast.component';
import { SidebarComponent } from './navigation/sidebar.component';

@Component({
  selector: 'app',
  standalone: true,
  imports: [CommonModule, RouterOutlet, ToastComponent, SidebarComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  // sidebar width in px; default 0 so content covers full width initially
  sidebarWidth = 0;

  onSidebarToggle(collapsed: boolean) {
    // when collapsed=true, keep sidebar out of flow (0) and show small floating hamburger;
    // when expanded, set width to the full sidebar width so content shrinks
    this.sidebarWidth = collapsed ? 0 : 220;
  }
}