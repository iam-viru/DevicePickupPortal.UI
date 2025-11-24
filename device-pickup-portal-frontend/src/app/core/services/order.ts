import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
export interface DeviceItemDto {
  deviceType: string;
  brand: string;
  model: string;
  conditionNotes: string;
}
export interface CreateOrderRequest {
  customerName: string;
  customerEmail: string;
  pickupAddress: string;
  pickupDate: string; // ISO string
  devices: DeviceItemDto[];
}

export interface Order {
  id: number;
  customerName: string;
  customerEmail: string;
  pickupAddress: string;
  pickupDate: string;
  status: number;
  devices: DeviceItemDto[];
}
@Injectable({
  providedIn: 'root',
})
export class Order {
   private baseUrl = 'https://localhost:5001/api/orders'; // adjust port to your API

  constructor(private http: HttpClient) { }

  createOrder(request: CreateOrderRequest): Observable<Order> {
    return this.http.post<Order>(this.baseUrl, request);
  }

  getOrders(status?: number): Observable<Order[]> {
    let url = this.baseUrl;
    if (status !== undefined) {
      url += `?status=${status}`;
    }
    return this.http.get<Order[]>(url);
  }

  updateStatus(orderId: number, newStatus: number): Observable<Order> {
    return this.http.put<Order>(`${this.baseUrl}/${orderId}/status`, newStatus);
  }
}
