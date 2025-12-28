import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../services/order.service';

@Component({
  selector: 'app-order-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-history.html',
  styleUrls: ['./order-history.css'],
})
export class OrderHistory {
  orders = [] as any[];

  constructor(private ordersSvc: OrderService) {
    this.orders = this.ordersSvc.getOrders();
  }
}
