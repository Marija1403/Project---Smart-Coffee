import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-coffee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './coffee-list.component.html',
  styleUrls: ['./coffee-list.component.css']
})
export class CoffeeListComponent {
  coffees = [
    { name: 'Espresso', description: 'Strong and bold', price: 2.5 },
    { name: 'Latte', description: 'Smooth and milky', price: 3 },
    { name: 'Cappuccino', description: 'Creamy with foam', price: 3.5 }
  ];

  orders: any[] = [];
  totalPrice: number = 0;

  orderCoffee(coffee: any) {
    const existingOrder = this.orders.find(o => o.name === coffee.name);
    if (existingOrder) {
      existingOrder.quantity += 1;
    } else {
      this.orders.push({ ...coffee, quantity: 1 });
    }
    this.calculateTotal();
  }

  clearOrders() {
    this.orders = [];
    this.totalPrice = 0;
  }

  calculateTotal() {
    this.totalPrice = this.orders.reduce((sum, order) => {
      return sum + order.price * order.quantity;
    }, 0);
  }
}



