import { Component, inject, signal } from '@angular/core';
import { AuditLogService } from './services/auditlog.service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-auditlog',
  imports: [CommonModule],
  templateUrl: './auditlog.html',
  styleUrl: './auditlog.css'
})
export class AuditLogComponent {
 
  private auditService = inject(AuditLogService);
 
  logs = signal<any[]>([]);
 
  ngOnInit() {
    this.loadLogs();
  }
 
  loadLogs() {
    this.auditService.getLogs().subscribe(res => {
      console.log('Audit Logs:', res);
      this.logs.set(res);
    });
  }
}
 