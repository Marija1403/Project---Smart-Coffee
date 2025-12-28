import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../services/cart.service';
import { OrderService } from '../services/order.service';
import { ToastService } from '../toast/toast.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payment.html',
  styleUrls: ['./payment.css'],
})
export class Payment {
  items = [] as any[];
  total = 0;

  constructor(private cart: CartService, private orders: OrderService, private toast: ToastService, private router: Router) {
    this.items = this.cart.getItems();
    this.total = this.items.reduce((s, i) => s + i.price * i.quantity, 0);
  }

  confirmOrder() {
    if (this.items.length === 0) return;
    const placed = this.orders.saveOrder({ items: this.items, total: this.total });
    this.toast.show('Order placed successfully!');
    this.cart.clearCart();
    this.router.navigate(['/coffees']);
  }
}
