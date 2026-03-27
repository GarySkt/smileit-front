import { Component } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

export interface SalesOrder {
  image: string;
  product: string;
  customer: string;
  qty: number;
  color: string;
  status: 'Pending' | 'Shipped' | 'Delivered';
  paymentMethod: string;
  total: number;
  icon: string;
}

@Component({
  selector: 'app-sales-orders',
  imports: [MaterialModule, TablerIconsModule, MatIconModule, CommonModule],
  templateUrl: './sales-orders.component.html',
  styleUrl: './sales-orders.component.scss',
})
export class AppSalesOrdersComponent {

  displayedColumns: string[] = [
    'product',
    'customer',
    'qty',
    'status',
    'payment',
    'total'
  ]; 

  salesOrders: SalesOrder[] = [
    {
      image: 'assets/images/products/product-1.webp',
      product: 'LuxeSoft Memory Foam Pillow Set',
      customer: 'Emma Watson',
      qty: 3,
      status: 'Pending',
      color: 'error',
      paymentMethod: 'Credit Card',
      total: 180,
      icon: 'solar:card-line-duotone'
    },
    {
      image: 'assets/images/products/product-2.webp',
      product: 'Solar Desk Lamp with Matte Finish',
      customer: 'Michael Brown',
      qty: 2,
      status: 'Shipped',
      color: 'warning',
      paymentMethod: 'UPI',
      total: 120,
      icon: 'solar:transfer-horizontal-line-duotone'
    },
    {
      image: 'assets/images/products/product-3.webp',
      product: 'Artisan Coffee Maker with Wood Finish',
      customer: 'Olivia Johnson',
      qty: 1,
      status: 'Delivered',
      color: 'success',
      paymentMethod: 'Cash on Delivery',
      total: 250,
      icon: 'solar:dollar-minimalistic-line-duotone'
    },
    {
      image: 'assets/images/products/product-4.webp',
      product: 'Wireless Noise Canceling Earbuds',
      customer: 'Daniel Lee',
      qty: 2,
      status: 'Shipped',
      color: 'warning',
      paymentMethod: 'UPI',
      total: 200,
      icon: 'solar:transfer-horizontal-line-duotone'
    },
    {
      image: 'assets/images/products/product-5.webp',
      product: 'Minimalist Glass Coffee Table',
      customer: 'Sophia Garcia',
      qty: 1,
      status: 'Delivered',
      color: 'success',
      paymentMethod: 'Cash on Delivery',
      total: 450,
      icon: 'solar:dollar-minimalistic-line-duotone'
    }
  ];

}
