import { Component, OnInit } from '@angular/core';

import { EventService } from 'src/app/services/event.service';

import { Event as AppEvent } from 'src/app/models';

@Component({

  selector: 'app-calendar-view',

  templateUrl: './calender-view.component.html',

  styleUrls: ['./calender-view.component.css']

})

export class CalendarViewComponent implements OnInit {

  events: AppEvent[] = [];

  filteredEvents: AppEvent[] = [];

  selectedType: string = 'all';

  colorMap: Record<string, string> = {

    conference: '#007bff',

    workshop: '#28a745',

    webinar: '#ffc107',

    meetup: '#17a2b8'

  };

  constructor(private es: EventService) {}

  ngOnInit(): void {

    this.loadEvents();

  }

  private loadEvents(): void {

    this.es.getEvents().subscribe({

      next: (arr: AppEvent[]) => {

        if (arr && Array.isArray(arr)) {

          this.events = arr.sort(

            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()

          );

          this.filteredEvents = [...this.events];

        }

      },

      error: (err) => console.error('Error loading events:', err)

    });

  }

  getColorKeys(): string[] {

    return Object.keys(this.colorMap);

  }

  filterEventsByType(event: Event): void {

    const select = event.target as HTMLSelectElement;

    const type = select.value;

    this.selectedType = type;

    this.filteredEvents = type === 'all'

      ? [...this.events]

      : this.events.filter(e => e.type === type);

  }

  getColor(type: string | null | undefined): string {

    return type ? this.colorMap[type] ?? '#ccc' : '#ccc';

  }

}
 