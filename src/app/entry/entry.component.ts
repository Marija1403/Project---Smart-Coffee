import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-entry',
  standalone: true,
  template: `
    <section class="entry" style="display:flex;flex-direction:column;align-items:center;gap:12px;padding:40px;text-align:center;">
      <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200&q=80&auto=format&fit=crop" alt="Welcome" (click)="enter()" style="width:100%;max-width:900px;height:360px;object-fit:cover;cursor:pointer;border-radius:12px;box-shadow:0 6px 20px rgba(0,0,0,0.12)" />
      <h1 style="margin:0">Welcome to SmartCoffee</h1>
      <p style="max-width:720px;color:#444">Tap the image to enter the menu and start ordering your favorite coffee.</p>
    </section>
  `
})
export class EntryComponent {
  constructor(private router: Router) {}
  enter() {
    this.router.navigate(['/coffees']);
  }
}
