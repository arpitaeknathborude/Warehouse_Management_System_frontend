import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { PutAwayTaskService } from './services/putaway.service';

@Component({
  selector: 'app-putaway',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './putaway.html',
  styleUrls: ['./putaway.css']
})
export class PutAwayTaskComponent implements OnInit {
  // 1. Dependency Injection using inject()
  private service = inject(PutAwayTaskService);
  private http = inject(HttpClient);

  // 2. Signals for State Management
  tasks = signal<any[]>([]);
  receipts = signal<any[]>([]);
  items = signal<any[]>([]);
  bins = signal<any[]>([]);
  
  showForm = signal(false);
  isEdit = signal(false);

  formData = {
    taskID: 0,
    receiptID: '',
    itemID: '',
    targetBinID: '',
    quantity: '',
    status: 'Pending'
  };

  ngOnInit() {
    this.load();
    this.loadDropdowns();
  }

  load() {
    this.service.getAll().subscribe({
      next: (res) => this.tasks.set(res),
      error: (err) => console.error('Error loading tasks:', err)
    });
  }

  loadDropdowns() {
    // Basic implementation; you can also use forkJoin for parallel loading
    this.http.get<any[]>('https://localhost:7056/api/Inboundreceipt')
      .subscribe(res => this.receipts.set(res));

    this.http.get<any[]>('https://localhost:7056/api/item')
      .subscribe(res => this.items.set(res));

    this.http.get<any[]>('https://localhost:7056/api/binlocation')
      .subscribe(res => this.bins.set(res));
  }

  openForm() {
    this.showForm.set(true);
    this.isEdit.set(false);
    this.formData = {
      taskID: 0,
      receiptID: '',
      itemID: '',
      targetBinID: '',
      quantity: '',
      status: 'Pending'
    };
  }

  edit(t: any) {
    this.isEdit.set(true);
    this.showForm.set(true);
    this.formData = { ...t };
  }

  save() {
    const payload = {
      receiptID: Number(this.formData.receiptID),
      itemID: Number(this.formData.itemID),
      targetBinID: Number(this.formData.targetBinID),
      quantity: Number(this.formData.quantity),
      status: this.formData.status
    };

    const request$ = this.isEdit() 
      ? this.service.update(this.formData.taskID, payload)
      : this.service.create(payload);

    request$.subscribe({
      next: () => {
        this.load();
        this.showForm.set(false);
      },
      error: (err) => console.error('Save failed:', err)
    });
  }

  delete(id: number) {
    if (confirm('Delete?')) {
      this.service.delete(id).subscribe({
        next: () => {
          // Efficiently update signal locally
          this.tasks.update(prev => prev.filter(x => x.taskID !== id));
        },
        error: (err) => console.error('Delete failed:', err)
      });
    }
  }

  // 🔥 Helper methods now read from Signals
  getReceiptName(id: number) {
    return this.receipts().find(x => x.receiptID == id)?.receiptNumber || ('Receipt ' + id);
  }

  getItemName(id: number) {
    return this.items().find(x => x.itemID == id)?.name || id;
  }

  getBinName(id: number) {
    const b = this.bins().find(x => x.binID == id);
    return b ? `${b.code} (Zone ${b.zoneID})` : id;
  }
}