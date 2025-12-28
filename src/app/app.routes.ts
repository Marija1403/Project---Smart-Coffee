import { Routes } from '@angular/router';
import { CoffeeListComponent } from './coffee-list/coffee-list.component';
import { EntryComponent } from './entry/entry.component';
import { Payment } from './payment/payment';
import { OrderHistory } from './order-history/order-history';

export const routes: Routes = [
    { path: '', component: EntryComponent },
    { path: 'coffees', component: CoffeeListComponent },
    { path: 'payment', component: Payment },
    { path: 'order-history', component: OrderHistory }
];
