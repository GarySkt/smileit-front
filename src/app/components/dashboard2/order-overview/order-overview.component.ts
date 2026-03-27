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

export interface orderoverviewChart {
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

interface month {
  value: string;
  viewValue: string;
}

@Component({
  selector: 'app-order-overview',
  imports: [MaterialModule, NgApexchartsModule, MatButtonModule, TablerIconsModule, MatIconModule],
  templateUrl: './order-overview.component.html',
})
export class AppOrderOverviewComponent {
  @ViewChild('chart') chart: ChartComponent = Object.create(null);
  public orderoverviewChart!: Partial<orderoverviewChart> | any;

  months: month[] = [
    { value: 'mar', viewValue: '2026' },
    { value: 'April', viewValue: '2025' },
    { value: 'May', viewValue: '2024' },
  ];

  constructor() {
    this.orderoverviewChart = {

      series: [
        {
          color: "var(--mat-sys-primary)",
          name: "Total Sales",
          data: [0, 4, 2, 7, 2, 1, 0],
        },
        {
          color: "#70C748",
          name: "Total Orders",
          data: [2, 4, 0, 2, 1, 4, 2],
        },
      ],
      dataLabels: {
        enabled: false,
      },
      chart: {
        fontFamily: "inherit",
        foreColor: "#adb0bb",
        height: 230,
        width: "100%",
        type: "area",
        toolbar: {
          show: false,
        },
        stacked: false,
      },
      legend: {
        show: false,
      },
      grid: {
        yaxis: {
          lines: {
            show: false
          }
        }
      },
      stroke: {
        curve: "smooth",
        width: 2,
      },
      colors: ["var(--mat-sys-primary)", "#70C748"],
      fill: {
        type: "gradient",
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
      xaxis: {
        labels: {
          show: true,
        },
        type: "category",
        categories: ["Jan2026", "Feb2026", "March2026", "Apr2026", "May2026", "Jun2026", "Jul2026"],
        axisTicks: {
          show: false,
        },
        axisBorder: {
          show: false,
        },
      },
      yaxis: {
        axisTicks: {
          show: false,
        },
        axisBorder: {
          show: false,
        },
        labels: {
          show: true,
          formatter: function (value: string) {
            return value + "k";
          },
        },
      },
      tooltip: {
        theme: "dark",
      },

    };
  }
}
