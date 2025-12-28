import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from './toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="visible" class="toast">{{ message }}</div>
  `,
  styles: [
    `.toast { position: fixed; bottom: 20px; right: 20px; background:#333; color:#fff; padding:10px 14px; border-radius:6px; box-shadow:0 2px 8px rgba(0,0,0,0.2); }
    `
  ]
})
export class ToastComponent {
  message = '';
  visible = false;

  constructor(private toast: ToastService) {
    this.toast.messages$.subscribe(m => {
      this.message = m;
      this.visible = true;
      setTimeout(() => this.visible = false, 3000);
    });
  }
}
