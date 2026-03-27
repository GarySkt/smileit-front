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

export interface customersegmentationChart {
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
  selector: 'app-customer-segmentation',
  imports: [MaterialModule, NgApexchartsModule, MatButtonModule, TablerIconsModule, MatIconModule],
  templateUrl: './customer-segmentation.component.html',
})
export class AppCustomerSegmentationComponent {
  @ViewChild('chart') chart: ChartComponent = Object.create(null);
  public customersegmentationChart!: Partial<customersegmentationChart> | any;

  constructor() {
    this.customersegmentationChart = {

      color: "#adb5bd",
      series: [2310, 800, 310],
      labels: ['Small Business', 'Enterprise', 'Individuals'],
      chart: {
        height: 170,
        type: "donut",
        fontFamily: "inherit",
        foreColor: "#adb0bb",
      },
      stroke: {
        show: true,
        colors: "var(--mat-card-elevated-container-color)",
        width: 3,
      },
      dataLabels: {
        enabled: false,
      },

      legend: {
        show: false,
      },
      colors: ["var(--mat-sys-primary)", "#F6B51E", "var(--mat-sys-secondary"],

      plotOptions: {
        pie: {
          donut: {
            size: "70%",
            labels: {
              show: true,
              total: {
                show: true,
                label: "Total",
                formatter: function (w: { globals: { seriesTotals: any[]; }; }) {
                  return w.globals.seriesTotals.reduce((a, b) => a + b, 0);
                }
              }
            }
          }
        }
      },

      tooltip: {
        theme: "dark",
        fillSeriesColor: false,
      },

    };
  }

}