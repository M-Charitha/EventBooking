import { Component, OnInit, OnDestroy } from '@angular/core';
import { AdminService } from 'src/app/services/admin.service';
import { EventModel } from 'src/app/models';
import { Router } from '@angular/router';

import { Subscription } from 'rxjs';

@Component({

  selector: 'app-event-list',

  templateUrl: './event-list.component.html',

  styleUrls: ['./event-list.component.scss']

})

export class EventListComponent implements OnInit, OnDestroy {

  events: EventModel[] = [];

  total = 0;

  loading = false;

  filters: any = {};

  private sub: Subscription | null = null;

  constructor(private adminService: AdminService, private router: Router) {}

  ngOnInit(): void {

    this.load();

    window.addEventListener('adminFiltersChanged', this.onFiltersEvent as EventListener);

  }

  ngOnDestroy(): void {

    window.removeEventListener('adminFiltersChanged', this.onFiltersEvent as EventListener);

  }

  onFiltersEvent = (ev: any) => {

    this.filters = ev?.detail || {};

    this.load();

  }

  load(page = 1) {

    this.loading = true;

    const q = {

      page,

      pageSize: 50,

      ...this.filters

    };

    this.adminService.getEvents(q).subscribe({

      next: (res) => {

        this.events = res.data || [];

        this.total = res.total || this.events.length;

        this.loading = false;

      },

      error: (err) => {

        console.error('Failed to load events', err);

        this.loading = false;

      }

    });

  }

  goEdit(e: EventModel) {

    this.router.navigate(['/admin/events', e.id, 'edit']);

  }

  confirmDelete(e: EventModel) {

    if (!confirm(`Delete event "${e.title}"?`)) return;

    this.adminService.deleteEvent(e.id!).subscribe({

      next: () => this.load(),

      error: (err) => console.error(err)

    });

  }

  publishToggle(e: EventModel) {

    const newStatus = e.status === 'published' ? 'draft' : 'published';

    this.adminService.updateEvent(e.id!, { status: newStatus }).subscribe({

      next: () => this.load(),

      error: (err) => console.error(err)

    });

  }

}
 