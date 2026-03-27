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

export interface useractivityChart {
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
  selector: 'app-user-activity',
  imports: [MaterialModule, NgApexchartsModule, MatButtonModule, TablerIconsModule, MatIconModule],
  templateUrl: './user-activity.component.html',
})
export class AppUserActivityComponent {
  @ViewChild('chart') chart: ChartComponent = Object.create(null);
  public useractivityChart!: Partial<useractivityChart> | any;

  constructor() {
    this.useractivityChart = {

      series: [
        {
          name: "Checkout",
          data: [44, 55, 41, 67, 22, 43, 13],
        },
        {
          name: "Viewed",
          data: [13, 23, 20, 8, 13, 27, 44],
        },
      ],
      chart: {
        fontFamily: "inherit",
        foreColor: "#adb0bb",
        type: "bar",
        height: 240,
        stacked: true,
        toolbar: {
          show: false,
        },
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
      colors: ["var(--mat-sys-primary)", "var(--mat-sys-secondary)"],
      plotOptions: {
        bar: {
          horizontal: false,
          barHeight: '20%',
          columnWidth: '45%',
          borderRadius: 5,
          borderRadiusApplication: 'around', // 'around', 'end'
          borderRadiusWhenStacked: 'all', // 'all', 'last'
        },
      },
      stroke: {
        show: true,
        width: 2,
        colors: ['transparent'],
      },
      dataLabels: {
        enabled: false,
      },
      xaxis: {
        categories: [["Mon"], ["Tue"], ["Wed"], ["Thu"], ["Fri"], ["Sat"], ["Sun"]],
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          style: {
            fontSize: '10px',
          },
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
      legend: {
        show: false,
      },

    };
  }

}