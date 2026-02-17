import { Component, OnInit } from '@angular/core';
import { AdminService } from '../admin.service';

@Component({
  selector: 'app-match-booking',
  templateUrl: './match-booking.component.html',
  styleUrls: ['./match-booking.component.css']
})
export class MatchBookingComponent {

  selectedDate: string = '';
  selectedTime: string = '';

  results: any[] = [];
  searched = false;

  constructor(private bookingService: AdminService) {}

  searchBooking() {

    if (!this.selectedDate || !this.selectedTime) {
      alert("Please select date and time");
      return;
    }

    const dateTime = this.formatDateTime(
      this.selectedDate,
      this.selectedTime
    );

    this.bookingService.matchDateTime(dateTime)
      .subscribe(data => {

        this.results = data;
        this.searched = true;

      });

  }


  formatDateTime(date: string, time: string): string {

    return `${date} ${time}:00`;

  }

}
