import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-packing',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './packing.html',
  styleUrl: './packing.css',
})
export class PackingComponent implements OnInit {
  // 1. Dependency Injection using inject()
  private http = inject(HttpClient);

  // 2. Signals for State Management
  packings = signal<any[]>([]);
  orders = signal<any[]>([]);
  showForm = signal(false);
  isEdit = signal(false);
  editId = signal(0);

  // Form Data (Standard object for easy [(ngModel)] binding)
  newPacking: any = {
    orderID: 0,
    packageType: '',
    weight: 0,
    status: 'Packed',
  };

  private readonly API_URL = 'https://localhost:7056/api';

  ngOnInit() {
    this.getData();
    this.loadOrders();
  }

  getData() {
    this.http.get<any[]>(`${this.API_URL}/packing`).subscribe({
      next: (res) => this.packings.set(res),
      error: (err) => console.error('Fetch error:', err)
    });
  }

  loadOrders() {
    this.http.get<any[]>(`${this.API_URL}/order`).subscribe({
      next: (res) => this.orders.set(res),
      error: (err) => console.error('Orders load error:', err)
    });
  }

  openCreate() {
    this.resetForm();
    this.isEdit.set(false);
    this.showForm.set(true);
  }

  openEdit(p: any) {
    this.isEdit.set(true);
    this.showForm.set(true);
    this.editId.set(p.packID);

    this.newPacking = {
      orderID: p.orderID,
      packageType: p.packageType,
      weight: p.weight,
      status: p.status,
    };
  }

  save() {
    if (this.isEdit()) {
      const updateData = { status: this.newPacking.status };
      
      this.http.put(`${this.API_URL}/packing/${this.editId()}`, updateData)
        .subscribe({
          next: () => {
            alert('Status Updated');
            this.finalizeAction();
          },
          error: (err) => console.error('Update failed:', err)
        });
    } else {
      this.http.post(`${this.API_URL}/packing`, this.newPacking)
        .subscribe({
          next: () => this.finalizeAction(),
          error: (err) => console.error('Create failed:', err)
        });
    }
  }

  private finalizeAction() {
    this.getData();
    this.close();
  }

  delete(id: number) {
    if (confirm('Are you sure?')) {
      this.http.delete(`${this.API_URL}/packing/${id}`).subscribe({
        next: () => {
          // Instant UI feedback by updating the signal locally
          this.packings.update(prev => prev.filter(p => p.packID !== id));
          alert('Deleted');
        },
        error: (err) => console.error('Delete failed:', err)
      });
    }
  }

  close() {
    this.showForm.set(false);
  }

  resetForm() {
    this.newPacking = {
      orderID: 0,
      packageType: '',
      weight: 0,
      status: 'Packed',
    };
  }
}