import { Component, ViewChild } from '@angular/core';
import {
  ChartComponent,
  NgApexchartsModule,
  ApexAxisChartSeries,
  ApexChart,
  ApexDataLabels,
  ApexLegend,
  ApexStroke,
  ApexTooltip,
  ApexPlotOptions,
  ApexResponsive,
  ApexGrid,
  ApexXAxis,
  ApexYAxis,
  ApexFill,
} from 'ng-apexcharts';
import { MaterialModule } from '../../../material.module';
import { MatButtonModule } from '@angular/material/button';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatMenuModule } from '@angular/material/menu';

export interface Month {
  value: string;
  viewValue: string;
}

export interface TotalSalesChartOptions {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  tooltip: ApexTooltip;
  stroke: ApexStroke;
  legend: ApexLegend;
  responsive?: ApexResponsive[];
  grid: ApexGrid;
  xaxis: ApexXAxis;
  yaxis: ApexYAxis;
  colors: string[];
  labels?: string[];
  fill: ApexFill;
}

@Component({
  selector: 'app-total-sales',
  standalone: true,
  imports: [
    MaterialModule,
    NgApexchartsModule,
    MatButtonModule,
    TablerIconsModule,
    MatIconModule,
    MatFormFieldModule,
    MatSelectModule,
    MatMenuModule,
  ],
  templateUrl: './total-sales.component.html',
})
export class AppTotalSalesComponent {
  @ViewChild('chart') chart!: ChartComponent;
  public totalsalesChart!: TotalSalesChartOptions;

  months: Month[] = [
    { value: 'mar', viewValue: '2026' },
    { value: 'apr', viewValue: '2025' },
    { value: 'may', viewValue: '2024' },
  ];

  private readonly monthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
  private readonly categories = Array.from({ length: 19 }, (_, i) =>
    i % 3 === 0 ? this.monthLabels[Math.floor(i / 3)] : ''
  );

  constructor() {
    this.totalsalesChart = {
      series: [
        {
          name: 'offline',
          type: 'column',
          data: [50, 60, 40, 70, 120, 40, 50, 70, 50, 130, 160, 80, 50, 70, 85, 60, 50, 70, 40],
        },
        {
          name: 'online',
          type: 'line',
          data: [50, 60, 40, 70, 120, 40, 50, 70, 50, 130, 160, 80, 50, 70, 85, 60, 50, 70, 40],
        },
      ],

      chart: {
        type: 'line',
        fontFamily: 'inherit',
        height: 225,
        stacked: false,
        toolbar: { show: false },
        offsetX: 0,
        offsetY: 0,
      },

      colors: ['var(--mat-sys-primary)', 'var(--mat-sys-primary-fixed-dim)'],

      plotOptions: {
        bar: {
          horizontal: false,
          barHeight: '90%',
          columnWidth: '95%',
        },
      },

      stroke: {
        width: [2, 2],
        curve: 'straight',
        colors: ['transparent', 'var(--mat-sys-primary)'],
      },

      fill: {
        opacity: [0.25, 1],
        colors: ['var(--mat-sys-primary-fixed-dim)', 'var(--mat-sys-primary)'],
        type: ['solid', 'solid'],
      },

      xaxis: {
        categories: this.categories,
        offsetX: 25,
        labels: { style: { colors: '#666' } },
        axisBorder: { show: false },
        axisTicks: { show: false },
      },

      yaxis: { show: false },

      dataLabels: { enabled: false },

      grid: {
        show: false,
        padding: { bottom: -10 },
      },

      tooltip: {
        enabled: true,
        theme: 'dark',
      },

      legend: { show: false },
    };
  }
}
