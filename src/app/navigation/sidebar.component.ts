import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  host: {
    '[class.collapsed]': 'collapsed'
  },
  template: `
    <aside class="sidebar">
      <button class="hamburger" (click)="toggle()" aria-label="Toggle menu">☰</button>
      <nav class="nav" *ngIf="!collapsed">
        <a routerLink="/coffees" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Coffee List</a>
        <a routerLink="/order-history" routerLinkActive="active">Order History</a>
      </nav>
    </aside>
  `,
  styles: [
    `:host{display:block}
    /* When collapsed we show a small fixed hamburger over content - flush to the top */
    :host(.collapsed){ width: 0 !important; }
    :host(.collapsed) .sidebar{position:fixed;left:0;top:0;width:48px;height:48px;padding:8px;box-shadow:0 2px 12px rgba(0,0,0,0.06);border-right:none;border-radius:0 6px 6px 0;overflow:visible;z-index:1002}
    /* Full sidebar (in flow) */
    .sidebar{width:100%;background:#fff;border-right:1px solid #eee;padding:12px;box-shadow:0 2px 12px rgba(0,0,0,0.04);min-height:100vh;box-sizing:border-box;transition:width .18s ease}
    .hamburger{font-size:18px;background:transparent;border:none;cursor:pointer;margin-bottom:12px}
    .nav{display:flex;flex-direction:column;gap:8px;margin-top:8px}
    .nav a{padding:8px 10px;border-radius:6px;color:#333;text-decoration:none}
    .nav a.active{background:#f06a37;color:#fff}
    `
  ]
})
export class SidebarComponent {
  // start collapsed by default
  collapsed = true;
  @Output() collapsedChange = new EventEmitter<boolean>();

  toggle() {
    this.collapsed = !this.collapsed;
    this.collapsedChange.emit(this.collapsed);
  }
}
