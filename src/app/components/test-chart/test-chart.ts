import { Component } from '@angular/core';

@Component({
  selector: 'app-test-chart',
  imports: [],
  templateUrl: './test-chart.html',
  styleUrl: './test-chart.css'
})
export class TestChart {

}

import { Component } from '@angular/core';

import { ChartConfiguration, ChartType } from 'chart.js';

@Component({

  selector: 'app-test-chart',
  templateUrl: './test-chart.html',


})

export class TestChartComponent {

  public barChartOptions: ChartConfiguration['options'] = {

    responsive: true,

    plugins: { legend: { display: true } }

  };

  public barChartType: ChartType = 'bar';

  public barChartData: ChartConfiguration['data'] = {

    labels: ['Music Fest', 'Tech Expo', 'Art Fair', 'Startup Meetup'],

    datasets: [

      { data: [45, 37, 60, 70], label: 'Tickets Sold' }

    ]

  };

}
 