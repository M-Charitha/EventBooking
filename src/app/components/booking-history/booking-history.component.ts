// src/app/booking-history/booking-history.component.ts
import { Component, OnInit } from '@angular/core';
import { EventService } from 'src/app/services/event.service';
import { Booking } from 'src/app/models';
@Component({
 selector: 'app-booking-history',
 templateUrl: './booking-history.component.html',
 styleUrls: ['./booking-history.component.css']
})
export class BookingHistoryComponent implements OnInit {
 bookings: Booking[] = [];
 constructor(private es: EventService) {}
 ngOnInit(): void {
   this.es.getBookingHistory().subscribe(b => this.bookings = b);
 }
}