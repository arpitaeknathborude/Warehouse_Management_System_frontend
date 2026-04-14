import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ShipmentService } from './services/shipment.service';
import { Shipment } from './model/shipment.model';

@Component({
  selector: 'app-shipment',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './shipment.html',
  styleUrl: './shipment.css',
})
export class ShipmentComponent implements OnInit {
  // 1. Modern Dependency Injection
  private service = inject(ShipmentService);

  // 2. Reactive State using Signals
  shipments = signal<Shipment[]>([]);
  editId = signal<number | null>(null);
  showForm = signal(false); // Added for better UI toggle

  newShipment = {
    orderID: 0,
    carrier: ''
  };

  updateData = {
    status: '',
    deliveryDate: ''
  };

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.service.getAll().subscribe({
      next: (res) => this.shipments.set(res),
      error: (err) => console.error('Failed to load shipments', err)
    });
  }

  create() {
    this.service.create(this.newShipment).subscribe({
      next: () => {
        this.loadData();
        this.newShipment = { orderID: 0, carrier: '' };
        this.showForm.set(false);
      }
    });
  }

  edit(item: Shipment) {
    this.editId.set(item.shipmentID);
    this.updateData.status = item.status;
    this.updateData.deliveryDate = item.deliveryDate || '';
  }

  update() {
    const id = this.editId();
    if (id === null) return;

    this.service.updateStatus(id, this.updateData).subscribe({
      next: () => {
        this.loadData();
        this.cancelEdit();
      }
    });
  }

  cancelEdit() {
    this.editId.set(null);
  }

  delete(id: number) {
    if (confirm('Are you sure?')) {
      this.service.delete(id).subscribe({
        next: () => {
          // Optimization: Update local signal directly
          this.shipments.update(current => current.filter(s => s.shipmentID !== id));
        }
      });
    }
  }
}