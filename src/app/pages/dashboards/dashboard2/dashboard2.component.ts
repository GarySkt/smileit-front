import { Component } from '@angular/core';
import { TablerIconsModule } from 'angular-tabler-icons';
import { AppCustomerSegmentationComponent } from 'src/app/components/dashboard2/customer-segmentation/customer-segmentation.component';
import { DeskComponent } from 'src/app/components/dashboard2/desk/desk.component';
import { AppGroupCardComponent } from 'src/app/components/dashboard2/group-card/group-card.component';
import { AppLatestProductsComponent } from 'src/app/components/dashboard2/latest-products/latest-products.component';
import { AppMonthlySalesComponent } from 'src/app/components/dashboard2/monthly-sales/monthly-sales.component';
import { AppOrderOverviewComponent } from 'src/app/components/dashboard2/order-overview/order-overview.component';
import { AppRevenueGrowthComponent } from 'src/app/components/dashboard2/revenue-growth/revenue-growth.component';
import { AppSalesOrdersComponent } from 'src/app/components/dashboard2/sales-orders/sales-orders.component';
import { AppTotalAssetsComponent } from 'src/app/components/dashboard2/total-assets/total-assets.component';
import { AppTotalSalesComponent } from 'src/app/components/dashboard2/total-sales/total-sales.component';
import { AppUserActivityComponent } from 'src/app/components/dashboard2/user-activity/user-activity.component';


@Component({
  selector: 'app-dashboard2',
  standalone: true,
  imports: [
    TablerIconsModule,
    AppTotalSalesComponent,
    AppMonthlySalesComponent,
    AppRevenueGrowthComponent,
    AppGroupCardComponent,
    AppCustomerSegmentationComponent,
    AppOrderOverviewComponent,
    AppUserActivityComponent,
    AppLatestProductsComponent,
    AppTotalAssetsComponent,
    DeskComponent,
    AppSalesOrdersComponent
  ],
  templateUrl: './dashboard2.component.html',
})
export class AppDashboard2Component {
  constructor() { }
}
