import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { InboundReceiptService } from './services/inbound.service';

@Component({
  selector: 'app-inbound-receipt',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './inbound.html',
  styleUrls: ['./inbound.css']
})
export class InboundReceiptComponent implements OnInit {
  // 1. Dependency Injection using inject()
  private service = inject(InboundReceiptService);

  // 2. Signals for fine-grained reactivity
  receipts = signal<any[]>([]);
  showForm = signal(false);
  isEdit = signal(false);

  formData = {
    receiptID: 0,
    referenceNo: '',
    supplier: '',
    receiptDate: '',
    status: 'Received'
  };

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.service.getAll().subscribe({
      next: (res) => this.receipts.set(res),
      error: (err) => console.error('Failed to load receipts', err)
    });
  }

  openForm() {
    this.showForm.set(true);
    this.isEdit.set(false);
    this.formData = {
      receiptID: 0,
      referenceNo: '',
      supplier: '',
      receiptDate: new Date().toISOString().split('T')[0], // Simplified for date input
      status: 'Received'
    };
  }

  edit(item: any) {
    this.isEdit.set(true);
    this.showForm.set(true);
    // Clone to prevent direct mutation of the list signal
    this.formData = { ...item };
  }

  save() {
    if (this.isEdit()) {
      const updateData = {
        Supplier: this.formData.supplier,
        Status: this.formData.status
      };

      this.service.update(this.formData.receiptID, updateData).subscribe({
        next: () => this.finalizeSave(),
        error: (err) => console.error('Update failed', err)
      });
    } else {
      const payload = {
        ...this.formData,
        receiptDate: new Date(this.formData.receiptDate).toISOString()
      };

      this.service.create(payload).subscribe({
        next: () => this.finalizeSave(),
        error: (err) => console.error('Creation failed', err)
      });
    }
  }

  private finalizeSave() {
    this.loadData();
    this.showForm.set(false);
  }

  delete(id: number) {
    if (confirm('Are you sure?')) {
      this.service.delete(id).subscribe({
        next: () => {
          // Optimization: Update signal locally for instant UI feedback
          this.receipts.update(current => current.filter(r => r.receiptID !== id));
        },
        error: (err) => console.error('Delete failed', err)
      });
    }
  }
}