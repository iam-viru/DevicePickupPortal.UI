import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrdersList } from './pages/orders-list/orders-list';
import { FormsModule } from '@angular/forms'; 


@NgModule({
  declarations: [
    OrdersList
  ],
  imports: [
    CommonModule,
    FormsModule
  ]
})
export class AdminModule { }
