import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { CoffeeListComponent } from "./coffee-list/coffee-list.component";

@Component({
  selector: 'app',
  standalone: true,
  imports: [CommonModule, CoffeeListComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {
}