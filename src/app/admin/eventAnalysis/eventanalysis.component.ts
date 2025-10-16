import { Component, OnInit } from '@angular/core';

import { EventService } from '../../services/event.service';

import { ChartConfiguration, ChartType } from 'chart.js';

@Component({

  selector: 'app-eventanalysis',
  templateUrl: './eventanalysis.component.html',
  styleUrls: ['./eventanalysis.component.css']
})

export class EventAnalysisComponent implements OnInit {

  loading = false;

  // chart.js config

  public barChartOptions: ChartConfiguration['options'] = {

    responsive: true,

    maintainAspectRatio: false

  };

  public barChartType: ChartType = 'bar';

  public barChartData: ChartConfiguration['data'] = {

    labels: [],

    datasets: [{ data: [], label: 'Attendees' }]

  };

  constructor(private eventService: EventService) {}

  ngOnInit(): void {

    this.loadAnalytics();

  }

  loadAnalytics() {

    this.loading = true;

    this.eventService.getAnalytics().subscribe({

      next: (res: any) => {

        // Expecting something like { labels: [...], data: [...] } — adapt as necessary

        const labels = res.labels || (res.map ? res.map((r: any) => r.label) : []);

        const data = res.data || (res.map ? res.map((r: any) => r.value) : []);

        this.barChartData = { labels, datasets: [{ data, label: 'Attendees' }] };

        this.loading = false;

      },

      error: (err) => { console.error(err); this.loading = false; }

    });

  }

}
 