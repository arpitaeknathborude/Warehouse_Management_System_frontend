import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inventory.html',
  styleUrls: ['./inventory.css']
})
export class InventoryComponent implements OnInit {
  // 1. Dependency Injection using inject() instead of constructor
  private http = inject(HttpClient);

  // 2. Using a Signal for the inventory list (modern reactivity)
  inventoryList = signal<any[]>([]);

  ngOnInit(): void {
    this.getInventory();
  }

  getInventory() {
    this.http.get<any[]>('https://localhost:7056/api/InventoryBalance')
      .subscribe({
        next: (res) => {
          // 3. Updating the signal value
          this.inventoryList.set(res);
        },
        error: (err) => {
          console.error('Failed to fetch inventory:', err);
        }
      });
  }
}