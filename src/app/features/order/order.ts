import { Component, OnInit, signal } from '@angular/core';
 
import { CommonModule } from '@angular/common';
 
import { FormsModule } from '@angular/forms';
 
import { OrderService } from './services/order.service';
 
@Component({
 
  selector: 'app-order',
 
  standalone: true,
 
  imports: [CommonModule, FormsModule],
 
  templateUrl: './order.html',
 
  styleUrls: ['./order.css']
 
})
 
export class OrderComponent implements OnInit {
 
  orders = signal<any[]>([]);
 
  itemsList = signal<any[]>([]);
 
  showForm = signal(false);
 
  isEdit = signal(false);
 
  newOrder = signal<any>({
 
    OrderNumber: '',
 
    CustomerName: '',
 
    DeliveryAddress: '',
 
    OrderDate: '',
 
    RequiredDate: '',
 
    Items: [{ ItemID: 0, Quantity: 1 }]
 
  });
 
  constructor(private orderService: OrderService) {}
 
  ngOnInit() {
 
    this.getOrders();
 
    this.getItems();
 
  }
 
  getOrders() {
 
    this.orderService.getAll().subscribe(res => {
 
      this.orders.set(res);
 
    });
 
  }
 
  getItems() {
 
    this.orderService.getItems().subscribe(res => {
 
      this.itemsList.set(res);
 
    });
 
  }
 
  openCreate() {
 
    this.showForm.set(true);
 
    this.isEdit.set(false);
 
    this.resetForm();
 
  }
 
  closeForm() {
 
    this.showForm.set(false);
 
  }
 
  resetForm() {
 
    this.newOrder.set({
 
      OrderNumber: '',
 
      CustomerName: '',
 
      DeliveryAddress: '',
 
      OrderDate: '',
 
      RequiredDate: '',
 
      Items: [{ ItemID: 0, Quantity: 1 }]
 
    });
 
  }
 
  addItem() {
 
    const order = this.newOrder();
 
    order.Items.push({ ItemID: 0, Quantity: 1 });
 
    this.newOrder.set({ ...order });
 
  }
 
  removeItem(i: number) {
 
    const order = this.newOrder();
 
    order.Items.splice(i, 1);
 
    this.newOrder.set({ ...order });
 
  }
 
  createOrder() {
 
    const order = this.newOrder();
 
    order.OrderDate = new Date(order.OrderDate).toISOString();
 
    order.RequiredDate = new Date(order.RequiredDate).toISOString();
 
    this.orderService.create(order).subscribe(() => {
 
      this.getOrders();
 
      this.closeForm();
 
    });
 
  }
 
  editOrder(order: any) {
 
    this.showForm.set(true);
 
    this.isEdit.set(true);
 
    this.newOrder.set(JSON.parse(JSON.stringify(order)));
 
  }
 
  updateOrder() {
 
    this.orderService.update(this.newOrder()).subscribe(() => {
 
      this.getOrders();
 
      this.closeForm();
 
    });
 
  }
 
  deleteOrder(id: number) {
 
    this.orderService.delete(id).subscribe(() => {
 
      this.getOrders();
 
    });
 
  }
 
}
 
 