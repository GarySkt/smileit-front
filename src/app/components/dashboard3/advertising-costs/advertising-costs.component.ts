import { Component, ViewChild } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import {
  ApexChart,
  ChartComponent,
  ApexDataLabels,
  ApexLegend,
  ApexStroke,
  ApexTooltip,
  ApexAxisChartSeries,
  ApexPlotOptions,
  ApexResponsive,
  ApexGrid,
  ApexXAxis,
  ApexYAxis,
  NgApexchartsModule,
} from 'ng-apexcharts';
import { MatButtonModule } from '@angular/material/button';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MatIconModule } from '@angular/material/icon';

export interface advertisingcostsChart {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  tooltip: ApexTooltip;
  stroke: ApexStroke;
  legend: ApexLegend;
  responsive: ApexResponsive;
  grid: ApexGrid;
  xaxis: ApexXAxis;
  yaxis: ApexYAxis;
  colors: string | any;
  labels: string | any;
}

@Component({
  selector: 'app-advertising-costs',
  imports: [MaterialModule, NgApexchartsModule, MatButtonModule, TablerIconsModule, MatIconModule],
  templateUrl: './advertising-costs.component.html',
})
export class AppAdvertisingCostsComponent {
  @ViewChild('chart') chart: ChartComponent = Object.create(null);
  public advertisingcostsChart!: Partial<advertisingcostsChart> | any;

  constructor() {
    this.advertisingcostsChart = {

      chart: {
        id: "customers",
        type: "area",
        height: 80,
        sparkline: {
          enabled: true,
        },
        group: "sparklines",
        fontFamily: "inherit",
        foreColor: "#adb0bb",
      },
      series: [
        {
          name: "Users",
          color: "var(--mat-sys-error)",
          data: [36, 45, 35, 47, 38, 43],
        },
      ],
      stroke: {
        curve: "smooth",
        width: 2,
      },
      fill: {
        type: "gradient",
        color: "var(--mat-sys-error)",

        gradient: {
          shadeIntensity: 0,
          inverseColors: false,
          opacityFrom: 0.09,
          opacityTo: 0,
          stops: [20, 180],
        },
      },

      markers: {
        size: 0,
      },
      tooltip: {
        theme: "dark",
        fixed: {
          enabled: true,
          position: "right",
        },
        x: {
          show: false,
        },
      },

    };
  }

}