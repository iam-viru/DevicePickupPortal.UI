import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreateOrder } from './features/customer/pages/create-order/create-order'
import { OrdersList} from './features/admin/pages/orders-list/orders-list';


const routes: Routes = [
  { path: '', redirectTo: 'customer/create-order', pathMatch: 'full' },
  { path: 'customer/create-order', component: CreateOrder },
  { path: 'admin/orders', component: OrdersList },
  { path: '**', redirectTo: 'customer/create-order' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
