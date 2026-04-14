import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ZoneService } from './services/zone.service';
import { WarehouseService } from '../warehouse/services/warehouse.service';
import { Zone } from './model/zone.model';
import { Warehouse } from '../warehouse/model/warehouse.model';
import {Router} from '@angular/router'
@Component({
  selector: 'app-zone',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './zone.html',
  styleUrls: ['./zone.css']
})
export class ZoneComponent implements OnInit {
  // Use the Zone interface in your signals
  zones = signal<Zone[]>([]);
  warehouses = signal<Warehouse[]>([]);
 private router = inject(Router);
  showForm = signal(false);
  isEdit = signal(false);

  // Initialize formData with the Zone interface structure
  formData: Zone = {
    zoneID: 0,
    warehouseID: 0,
    warehouseName: '',
    name: '',
    zoneType: ''
  };

  constructor(
    private zoneService: ZoneService,
    private warehouseService: WarehouseService 
  ) {}

  ngOnInit() {
    this.loadData();
    this.loadWarehouses();
  }

  loadData() {
    this.zoneService.getAll().subscribe({
      next: (res) => this.zones.set(res),
      error: (err) => console.error('Failed to load zones', err)
    });
  }

  loadWarehouses() {
    this.warehouseService.getAll().subscribe({
      next: (res) => this.warehouses.set(res),
      error: (err) => console.error('Failed to load warehouses', err)
    });
  }

  openForm() {
    this.formData = { zoneID: 0, warehouseID: 0, warehouseName: '', name: '', zoneType: '' };
    this.isEdit.set(false);
    this.showForm.set(true);
  }

  edit(z: Zone) {
    this.formData = { ...z };
    this.isEdit.set(true);
    this.showForm.set(true);
  }

  save() {
    const action$ = this.isEdit() 
      ? this.zoneService.update(this.formData.zoneID, this.formData)
      : this.zoneService.create(this.formData);

    action$.subscribe({
      next: () => {
        this.loadData();
        this.showForm.set(false);
      },
      error: (err) => alert('Error saving data: ' + err.message)
    });
  }

  delete(id: number) {
    if (confirm("Are you sure you want to delete this zone?")) {
      this.zoneService.delete(id).subscribe(() => {
        this.loadData(); // UI refreshes instantly because of Signal
      this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {this.router.navigate(['/zone'])});
       this.loadData();
      });
    }
  }

  closeForm() {
    this.showForm.set(false);
  }
}