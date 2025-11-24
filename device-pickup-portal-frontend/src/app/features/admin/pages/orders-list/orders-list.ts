import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { Order } from '../../../../core/services/order';

@Component({
  selector: 'app-orders-list',
  standalone: false,
  templateUrl: './orders-list.html',
  styleUrl: './orders-list.css',
})
export class OrdersList implements OnInit {
  orders: Order[] = [];
  loading = false;
  errorMessage = '';
  selectedStatusFilter: number | '' = '';

    // Map of enum values (should match C# OrderStatus)
  statuses = [
    { value: 0, label: 'Requested' },
    { value: 1, label: 'Assigned' },
    { value: 2, label: 'Picked Up' },
    { value: 3, label: 'Received At Warehouse' },
    { value: 4, label: 'Completed' },
    { value: 5, label: 'Cancelled' }
  ];
constructor(private orderService: Order) { }
  ngOnInit(): void {
    this.loadOrders();
  }
   loadOrders(): void {
    this.loading = true;
    this.errorMessage = '';

    const status = this.selectedStatusFilter === '' ? undefined : Number(this.selectedStatusFilter);

    this.orderService.getOrders(status).subscribe({
      next: orders => {
        this.orders = orders;
        this.loading = false;
      },
      error: err => {
        console.error(err);
        this.errorMessage = 'Failed to load orders';
        this.loading = false;
      }
    });
  }

    onStatusFilterChange(): void {
    this.loadOrders();
  }
    updateStatus(order: Order, newStatus: number): void {
    this.orderService.updateStatus(order.id, newStatus).subscribe({
      next: updated => {
        order.status = updated.status;
      },
      error: err => {
        console.error(err);
        this.errorMessage = 'Failed to update status';
      }
    });
  }

  getStatusLabel(value: number): string {
    return this.statuses.find(s => s.value === value)?.label ?? 'Unknown';
  }


}
