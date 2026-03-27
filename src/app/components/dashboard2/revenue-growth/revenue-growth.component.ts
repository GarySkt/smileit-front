import { Component } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-revenue-growth',
  imports: [MaterialModule, RouterModule],
  templateUrl: './revenue-growth.component.html',
})
export class AppRevenueGrowthComponent {
  constructor() {}
}
