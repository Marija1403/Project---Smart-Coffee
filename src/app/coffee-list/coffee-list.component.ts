import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CoffeeService, Coffee } from '../services/coffee.service';
import { CartService } from '../services/cart.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-coffee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './coffee-list.component.html',
  styleUrls: ['./coffee-list.component.css']
})
export class CoffeeListComponent implements OnInit, OnDestroy {
  coffees: Coffee[] = [];
  cartItems: any[] = [];
  cartCount = 0;
  showPopover = false;

  private sub = new Subscription();

  constructor(private coffeeService: CoffeeService, private cart: CartService, private router: Router) {
    this.coffees = this.coffeeService.getCoffeeMenu();
  }

  ngOnInit() {
    this.sub.add(this.cart.items$.subscribe(items => {
      this.cartItems = items;
      this.cartCount = items.reduce((s, i) => s + i.quantity, 0);
    }));
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

  addToCart(coffee: Coffee) {
    this.cart.addToCart(coffee, 1);
  }

  togglePopover() {
    this.showPopover = !this.showPopover;
  }

  goToPayment() {
    this.router.navigate(['/payment']);
  }

  removeItem(id: number) {
    this.cart.removeFromCart(id);
  }

  updateQty(id: number, qty: number) {
    if (qty <= 0) this.removeItem(id);
    else this.cart.updateQuantity(id, qty);
  }
}



