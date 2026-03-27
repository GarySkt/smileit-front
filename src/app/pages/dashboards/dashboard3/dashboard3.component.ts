import { Component } from '@angular/core';
import { TablerIconsModule } from 'angular-tabler-icons';
import { AppTotalAssetsComponent } from 'src/app/components/dashboard2/total-assets/total-assets.component';
import { AppAdvertisingCostsComponent } from 'src/app/components/dashboard3/advertising-costs/advertising-costs.component';
import { AppGoodComponent } from 'src/app/components/dashboard3/good/good.component';
import { AppSalesComponent } from 'src/app/components/dashboard3/sales/sales.component';
import { AppTopProjectsComponent } from 'src/app/components/dashboard3/top-projects/top-projects.component';
import { AppTotalAssetsCardComponent } from 'src/app/components/dashboard3/total-assets-card/total-assets-card.component';
import { AppTotalProfitComponent } from 'src/app/components/dashboard3/total-profit/total-profit.component';
import { AppTotalSalesComponent } from 'src/app/components/dashboard3/total-sales/total-sales.component';
import { AppUpdateComponent } from 'src/app/components/dashboard3/update/update.component';


@Component({
  selector: 'app-dashboard3',
  standalone: true,
  imports: [
    TablerIconsModule,
    AppGoodComponent,
    AppUpdateComponent,
    AppTotalSalesComponent,
    AppTotalAssetsCardComponent,
    AppSalesComponent,
    AppTotalProfitComponent,
    AppAdvertisingCostsComponent,
    AppTotalAssetsComponent,
    AppTopProjectsComponent
  ],
  templateUrl: './dashboard3.component.html',
})
export class AppDashboard3Component {
  constructor() { }
}
