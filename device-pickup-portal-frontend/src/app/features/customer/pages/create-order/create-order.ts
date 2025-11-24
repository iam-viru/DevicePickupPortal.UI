import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Order } from '../../../../core/services/order';

@Component({
  selector: 'app-create-order',
  standalone: false,
  templateUrl: './create-order.html',
  styleUrl: './create-order.css',
})
export class CreateOrder {
  orderForm: FormGroup;
  submitted = false;
  successMessage = '';
  errorMessage = '';

  constructor(private fb: FormBuilder, private orderService: Order) {
  
    this.orderForm = this.fb.group({
      customerName: ['', Validators.required],
      customerEmail: ['', [Validators.required, Validators.email]],
      pickupAddress: ['', Validators.required],
      pickupDate: ['', Validators.required],
      devices: this.fb.array([
        this.createDeviceGroup()
      ])
    });
  }

  get devices(): FormArray {
    return this.orderForm.get('devices') as FormArray;
  }

  createDeviceGroup(): FormGroup {
    return this.fb.group({
      deviceType: ['', Validators.required],
      brand: ['', Validators.required],
      model: ['', Validators.required],
      conditionNotes: ['']
    });
  }

  addDevice():void{
    this.devices.push(this.createDeviceGroup());
  }
   removeDevice(index: number): void {
    if (this.devices.length > 1) {
      this.devices.removeAt(index);
    }
  }
   onSubmit(): void {
    this.submitted = true;
    this.successMessage = '';
    this.errorMessage = '';

    if (this.orderForm.invalid) {
      return;
    }

    const formValue = this.orderForm.value;
    const payload = {
      ...formValue,
      pickupDate: formValue.pickupDate // Angular sends as ISO string automatically
    };

    this.orderService.createOrder(payload).subscribe({
      next: order => {
        this.successMessage = `Order #${order.id} created successfully!`;
        this.orderForm.reset();
        this.devices.clear();
        this.addDevice();
        this.submitted = false;
      },
      error: err => {
        console.error(err);
        this.errorMessage = 'Something went wrong. Please try again.';
      }
    });
  }
}