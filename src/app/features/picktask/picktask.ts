import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { PickTaskService } from './services/picktask.service';

@Component({
  selector: 'app-pick-task',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './picktask.html',
  styleUrls: ['./picktask.css']
})
export class PickTaskComponent implements OnInit {
  // 1. Dependency Injection using inject()
  private service = inject(PickTaskService);
  private http = inject(HttpClient);

  // 2. Signals for state management
  pickTasks = signal<any[]>([]);
  orders = signal<any[]>([]);
  items = signal<any[]>([]);
  bins = signal<any[]>([]);

  showForm = signal(false);
  isEdit = signal(false);
  editId = signal(0);

  // Form Data (Standard object for easy [(ngModel)] binding)
  newTask: any = {
    orderID: 0,
    itemID: 0,
    binID: 0,
    pickQuantity: 1,
    status: 'Created'
  };

  ngOnInit() {
    this.getData();
    this.loadDropdowns();
  }

  getData() {
    this.service.getAll().subscribe({
      next: (res) => this.pickTasks.set(res),
      error: (err) => console.error('Error fetching tasks:', err)
    });
  }

  loadDropdowns() {
    this.http.get<any[]>('https://localhost:7056/api/order')
      .subscribe(res => this.orders.set(res));

    this.http.get<any[]>('https://localhost:7056/api/item')
      .subscribe(res => this.items.set(res));

    this.http.get<any[]>('https://localhost:7056/api/binlocation')
      .subscribe(res => this.bins.set(res));
  }

  openCreate() {
    this.resetForm();
    this.isEdit.set(false);
    this.showForm.set(true);
  }

  openEdit(task: any) {
    this.isEdit.set(true);
    this.showForm.set(true);
    this.editId.set(task.pickTaskID);

    this.newTask = {
      orderID: task.orderID,
      itemID: task.itemID,
      binID: task.binID,
      pickQuantity: task.pickQuantity,
      status: task.status
    };
  }

  save() {
    if (this.isEdit()) {
      const updateData = { status: this.newTask.status };
      
      this.service.update(this.editId(), updateData).subscribe({
        next: () => {
          alert('Status Updated');
          this.finalizeAction();
        },
        error: (err) => console.error("❌ Update Error:", err)
      });
    } else {
      this.service.create(this.newTask).subscribe({
        next: () => {
          this.finalizeAction();
        },
        error: (err) => console.error("❌ Create Error:", err)
      });
    }
  }

  private finalizeAction() {
    this.getData();
    this.close();
  }

  delete(id: number) {
    if (confirm('Delete this task?')) {
      this.service.delete(id).subscribe({
        next: () => {
          // Update local signal for instant UI feedback
          this.pickTasks.update(tasks => tasks.filter(t => t.pickTaskID !== id));
          alert('Deleted');
        },
        error: (err) => console.error(err)
      });
    }
  }

  close() {
    this.showForm.set(false);
  }

  resetForm() {
    this.newTask = {
      orderID: 0,
      itemID: 0,
      binID: 0,
      pickQuantity: 1,
      status: 'Created'
    };
  }
}