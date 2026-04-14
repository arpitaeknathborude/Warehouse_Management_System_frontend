import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WarehouseService } from './services/warehouse.service';
import { Warehouse } from './model/warehouse.model';
import {Router} from '@angular/router'

@Component({
  selector: 'app-warehouse',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './warehouse.html',
  styleUrls: ['./warehouse.css']
})
export class WarehouseComponent implements OnInit {

  
  // Define signals for reactive state
  warehouses = signal<Warehouse[]>([]);
  showForm = signal(false);
  isEdit = signal(false);
  private router = inject(Router);
  // formData remains a plain object for ngModel binding
  formData: Warehouse = {
    warehouseID: 0,
    name: '',
    location: '',
    status: 'Active'
  };

  constructor(private service: WarehouseService) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.service.getAll().subscribe({
      next: (data) => this.warehouses.set(data),
      error: (err) => console.error('Fetch failed', err)
    });
  }

  openForm() {
    this.formData = { warehouseID: 0, name: '', location: '', status: 'Active' };
    this.isEdit.set(false);
    this.showForm.set(true);
  }

  edit(data: Warehouse) {
    this.formData = { ...data };
    this.isEdit.set(true);
    this.showForm.set(true);
  }

  save() {
    const request$ = this.isEdit() 
      ? this.service.update(this.formData.warehouseID, this.formData)
      : this.service.create(this.formData);

    request$.subscribe(() => {
      this.showForm.set(false);
      this.loadData(); // Re-fetching will trigger the signal update
    });
  }

  delete(id: number) {
    if (confirm("Are you sure?")) {
      this.loadData();
      this.service.delete(id).subscribe(() => this.loadData());
      this.loadData();
      this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {this.router.navigate(['/warehouse'])});
     
 
    }
  }

  closeForm() {
    this.showForm.set(false);
  }
}