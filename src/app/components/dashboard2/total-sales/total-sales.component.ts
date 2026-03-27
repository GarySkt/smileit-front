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

export interface totalsalesChart {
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
  selector: 'app-total-sales',
  imports: [MaterialModule, NgApexchartsModule, MatButtonModule, TablerIconsModule, MatIconModule],
  templateUrl: './total-sales.component.html',
})
export class AppTotalSalesComponent {
  @ViewChild('chart') chart: ChartComponent = Object.create(null);
  public totalsalesChart!: Partial<totalsalesChart> | any;

  constructor() {
    this.totalsalesChart = {

      series: [
        {
          color: "var(--mat-sys-primary)",
          name: "Total Sales A",
          data: [2, 10, 50, 40, 70, 30, 35, 75, 90, 55, 70, 60, 80, 95, 100],
        },
        {
          color: "rgba(3, 14, 9, 0.1)",
          name: "Total Sales B",
          data: [1, 5, 25, 20, 35, 15, 17, 37, 45, 23, 35, 30, 40, 43, 50],
        },
      ],
      chart: {
        height: 130,
        type: "area",
        fontFamily: "inherit",
        foreColor: "#626b81",
        toolbar: {
          show: false,
        },
      },
      colors: ["var(--mat-sys-primary)", "rgba(3, 14, 9, 0.1)"],
      dataLabels: {
        enabled: false,
      },
      legend: {
        show: false,
      },
      grid: {
        show: false,
        borderColor: "rgba(0,0,0,0.1)",
        strokeDashArray: 1,
        xaxis: {
          lines: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: true,
          },
        },
        padding: {
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
        },
      },
      fill: {
        type: "gradient",
        gradient: {
          shadeIntensity: 0,
          inverseColors: false,
          opacityFrom: 0.05,
          opacityTo: 0,
          stops: [20, 180],
        },
      },
      stroke: {
        curve: "smooth",
        width: "2",
      },
      xaxis: {
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          show: false,
        },
      },

      yaxis: {
        labels: {
          show: false,
        },
      },
      tooltip: {
        theme: "dark",
      },

    };
  }
}
