import { Component, OnInit } from '@angular/core';

import { FormBuilder, Validators } from '@angular/forms';

import { EventService } from '../../services/event.service';

import { ActivatedRoute, Router } from '@angular/router';
import { EventModel } from 'src/app/models';


@Component({

  selector: 'app-event-form',

  templateUrl: './event-form.component.html',

  styleUrls: ['./event-form.component.scss']

})

export class EventFormComponent implements OnInit {

  form = this.fb.group({

    title: ['', Validators.required],

    description: [''],

    location: [''],

    startDate: ['', Validators.required],

    endDate: [''],

    capacity: [null],

    price: [0],

    status: ['draft'],

    tags: ['']

  });

  loading = false;

  editingId: string | null = null;

  constructor(

    private fb: FormBuilder,

    private eventService: EventService,

    private route: ActivatedRoute,

    private router: Router

  ) {}

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {

      this.editingId = id;

      this.loading = true;

      this.eventService.getEvent(id).subscribe({

        next: (e) => {

          this.form.patchValue({

            title: e.title,

            description: e.description,

            location: e.location,

            startDate: e.startDate ? e.startDate.substring(0,10) : '',

            endDate: e.endDate ? e.endDate.substring(0,10) : '',

            capacity: e.capacity,

            price: e.price,

            status: e.status,

            tags: (e.tags || []).join(', ')

          });

          this.loading = false;

        },

        error: (err) => { console.error(err); this.loading = false; }

      });

    }

  }

  save() {

    if (this.form.invalid) {

      this.form.markAllAsTouched();

      return;

    }

    const payload = { ...this.form.value } as any;

    payload.tags = payload.tags ? payload.tags.split(',').map((s: string) => s.trim()) : [];

    this.loading = true;

    if (this.editingId) {

      this.eventService.updateEvent(this.editingId, payload).subscribe({

        next: () => { this.loading = false; this.router.navigate(['/admin/events']); },

        error: (err) => { console.error(err); this.loading = false; }

      });

    } else {

      this.eventService.createEvent(payload).subscribe({

        next: () => { this.loading = false; this.router.navigate(['/admin/events']); },

        error: (err) => { console.error(err); this.loading = false; }

      });

    }

  }

}
 