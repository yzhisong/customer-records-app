import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

interface Customer {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'Customer Records';

  customers: Customer[] = [
    { id: 1, firstName: 'Yanzhi', lastName: 'Song', age: 35 },
    { id: 2, firstName: 'Pradeeba', lastName: 'Veerappan', age: 30 },
    { id: 3, firstName: 'Aniruddha', lastName: 'Paranjape', age: 26 },
    { id: 4, firstName: 'Avijit', lastName: 'Dutta', age: 32 },
    { id: 5, firstName: 'Vikas', lastName: 'Nigam', age: 32 },
    { id: 6, firstName: 'Ramesh', lastName: 'Somasundaram', age: 32 },
    { id: 7, firstName: 'Ganesan', lastName: 'Namburamalingam', age: 28 }
  ];

  selectedCustomer: Customer | null = null;
  showDetails = false;

  viewDetails(customer: Customer): void {
    this.selectedCustomer = customer;
    this.showDetails = true;
  }

  closeDetails(): void {
    this.showDetails = false;
    this.selectedCustomer = null;
  }
}

//export class App {
//  protected readonly title = signal('customer-records-app');
//}

/*
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('customer-records-app');
} */
