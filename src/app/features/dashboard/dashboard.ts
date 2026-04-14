import { Component, OnInit , ChangeDetectorRef} from '@angular/core';
import { DashboardService } from './services/dashboard.service';
import { Chart } from 'chart.js/auto';

@Component({

  selector: 'app-dashboard',

  templateUrl: './dashboard.html',

  styleUrls: ['./dashboard.css']

})

export class DashboardComponent implements OnInit {

  dashboardData: any = {};

  constructor(private dashboardService: DashboardService,private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {

    this.loadDashboard();

  }

  loadDashboard() {

    this.dashboardService.getDashboard().subscribe({

      next: (res) => {

        console.log("Dashboard:", res);

        this.dashboardData = res;

        // charts
        this.cdr.detectChanges();

        this.createBarChart();

        this.createPieChart();

      },

      error: (err) => console.error(err)

    });

  }

  createBarChart() {

    new Chart("barChart", {

      type: 'bar',

      data: {

        labels: ['Warehouses', 'Items', 'Zones'],

        datasets: [{

          label: 'Count',

          data: [

            this.dashboardData.totalWarehouses,

            this.dashboardData.totalItems,

            this.dashboardData.totalZones

          ]

        }]

      }

    });

  }

  createPieChart() {

    new Chart("pieChart", {

      type: 'pie',

      data: {

        labels: ['Bins', 'Shipments', 'Pick Tasks'],

        datasets: [{

          data: [

            this.dashboardData.totalBins,

            this.dashboardData.totalShipments,

            this.dashboardData.totalPickTasks

          ]

        }]

      }

    });

  }

}
 