import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CreateOrder } from './features/customer/pages/create-order/create-order'
import { OrdersList} from './features/admin/pages/orders-list/orders-list';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { CustomerModule } from './features/customer/customer-module';
import { AdminModule } from './features/admin/admin-module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
@NgModule({
  declarations: [
    App,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CustomerModule,
    AdminModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule 
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
