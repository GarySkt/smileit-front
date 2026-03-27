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
  ApexFill,
  ApexXAxis,
  ApexYAxis,
  NgApexchartsModule,
} from 'ng-apexcharts';
import { MatButtonModule } from '@angular/material/button';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MatIconModule } from '@angular/material/icon';

export interface monthlysalesChart {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  tooltip: ApexTooltip;
  stroke: ApexStroke;
  legend: ApexLegend;
  responsive: ApexResponsive;
  grid: ApexGrid;
  fill: ApexFill;
  xaxis: ApexXAxis;
  yaxis: ApexYAxis;
  colors: string | any;
  labels: string | any;
}

@Component({
  selector: 'app-monthly-sales',
  imports: [MaterialModule, NgApexchartsModule, MatButtonModule, TablerIconsModule, MatIconModule],
  templateUrl: './monthly-sales.component.html',
})
export class AppMonthlySalesComponent {
  @ViewChild('chart') chart: ChartComponent = Object.create(null);
  public monthlysalesChart!: Partial<monthlysalesChart> | any;

  constructor() {
    this.monthlysalesChart = {

      series: [
        {
          name: 'TEAM A',
          data: [44, 55, 41, 67, 22],
        },
        {
          name: 'TEAM B',
          data: [13, 23, 20, 8, 13],
        },
      ],
      chart: {
        fontFamily: "inherit",
        foreColor: "#adb0bb",
        type: "bar",
        height: 85,
        stacked: true,
        toolbar: {
          show: false,
        },
        sparkline: {
          enabled: true,
        },
      },
      colors: ["var(--mat-sys-secondary)", "rgba(255,255,255,0.2)"],
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: "35%",
          borderRadius: [3],
          borderRadiusApplication: 'end',
          borderRadiusWhenStacked: 'all'
        },
      },
      dataLabels: {
        enabled: false,
      },
      tooltip: {
        theme: "dark",
      },
      legend: {
        show: false,
      },

    };
  }
}
