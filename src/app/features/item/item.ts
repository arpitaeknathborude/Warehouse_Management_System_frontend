import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ItemService } from './services/item.service';

@Component({
  selector: 'app-item',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './item.html',
  styleUrls: ['./item.css']
})
export class ItemComponent implements OnInit {
  // 1. Modern Dependency Injection
  private itemService = inject(ItemService);

  // 2. State management using Signals
  items = signal<any[]>([]);
  showForm = signal(false);
  isEdit = signal(false);

  formData = {
    itemID: 0,
    name: '',
    sku: '',
    description: '',
    unitofMeasure: '',
    status: 'Active'
  };

  ngOnInit() {
    this.loadItems();
  }

  loadItems() {
    this.itemService.getAll().subscribe({
      next: (res) => this.items.set(res),
      error: (err) => console.error('Error fetching items:', err)
    });
  }

  openForm() {
    this.showForm.set(true);
    this.isEdit.set(false);
    this.formData = {
      itemID: 0,
      name: '',
      sku: '',
      description: '',
      unitofMeasure: '',
      status: 'Active'
    };
  }

  edit(item: any) {
    this.isEdit.set(true);
    this.showForm.set(true);
    this.formData = { ...item };
  }

  save() {
    // Determine the operation based on the signal value
    const request$ = this.isEdit() 
      ? this.itemService.update(this.formData.itemID, this.formData)
      : this.itemService.create(this.formData);

    request$.subscribe({
      next: () => {
        this.loadItems();
        this.showForm.set(false);
      },
      error: (err) => console.error('Save failed:', err)
    });
  }

  delete(id: number) {
    if (confirm('Are you sure?')) {
      this.itemService.delete(id).subscribe({
        next: () => {
          // Optimization: Update the local signal directly to avoid a full reload
          this.items.update(prev => prev.filter(item => item.itemID !== id));
        },
        error: (err) => console.error('Delete failed:', err)
      });
    }
  }
}