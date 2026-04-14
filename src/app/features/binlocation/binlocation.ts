import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BinLocationService } from './services/binlocation.service';
import { ZoneService } from '../zone/services/zone.service';

@Component({
  selector: 'app-bin-location',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './binlocation.html',
  styleUrls: ['./binlocation.css']
})
export class BinLocationComponent implements OnInit {
  // 1. Using inject() instead of Constructor injection
  private binService = inject(BinLocationService);
  private zoneService = inject(ZoneService);



  // 2. Using Signals for state (better performance & change detection)
  bins = signal<any[]>([]);
  zones = signal<any[]>([]);
  showForm = signal(false);
  isEdit = signal(false);

  formData = {
    binID: 0,
    zoneID: 0,
    code: '',
    capacity: '',
    status: 0
  };

  ngOnInit() {
    this.loadBins();
    this.loadZones();
  }

  // 3. Status mapping using an object (cleaner than switch)
  getStatusName(status: number): string {
    const statuses: Record<number, string> = {
      0: 'Available',
      1: 'Full',
      2: 'Blocked'
    };
    return statuses[status] ?? '';
  }

  loadBins() {
    this.binService.getAll().subscribe({
      next: (res) => this.bins.set(res),
      error: (err) => console.error('Error loading bins:', err)
    });
  }

  loadZones() {
    this.zoneService.getAll().subscribe({
      next: (res) => this.zones.set(res),
      error: (err) => console.error('Error loading zones:', err)
    });
  }

  openForm() {
    this.showForm.set(true);
    this.isEdit.set(false);
    this.formData = { binID: 0, zoneID: 0, code: '', capacity: '', status: 0 };
  }

  edit(bin: any) {
    this.showForm.set(true);
    this.isEdit.set(true);
    // Spread operator for a clean copy
    this.formData = { ...bin };
  }

  save() {
    const payload = {
      ...this.formData,
      zoneID: Number(this.formData.zoneID),
      capacity: Number(this.formData.capacity)
    };

    const request$ = this.isEdit() 
      ? this.binService.update(this.formData.binID, payload)
      : this.binService.create(payload);

    request$.subscribe({
      next: () => {
        alert(this.isEdit() ? "Updated successfully ✅" : "Saved successfully ✅");
        this.loadBins();
        this.showForm.set(false);
      },
      error: (err) => console.error('Save error:', err)
    });
  }

  delete(id: number) {
    if (confirm("Are you sure?")) {
      this.binService.delete(id).subscribe({
        next: () => {
          // Update signal array efficiently
          this.bins.update(prev => prev.filter(item => item.binID !== id));
          alert("Deleted successfully");
          
        },
        error: (err) => console.error('Delete error:', err)
      });
    }
  }
}