import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CreateOrder } from './pages/create-order/create-order';

import { ReactiveFormsModule, FormsModule } from '@angular/forms'; 

@NgModule({
  declarations: [
    CreateOrder,

  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class CustomerModule { }
