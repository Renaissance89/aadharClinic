import { Component, OnInit } from '@angular/core';
import { AdminService } from '../admin.service';

@Component({
  selector: 'app-match-booking',
  templateUrl: './match-booking.component.html',
  styleUrls: ['./match-booking.component.css']
})
export class MatchBookingComponent {

  selectedDate: string = '';

  bookings: any[] = [];

  isLoading: boolean = false;

  constructor(private bookingService: AdminService) {}

  searchBookings() {

    if (!this.selectedDate) {
      alert("Please select date");
      return;
    }

    this.isLoading = true;

    this.bookingService.getBookingsByDate(this.selectedDate)
      .subscribe((response: any) => {

        this.isLoading = false;

        if (response.status === "success") {

          this.bookings = response.data;

        } else {

          this.bookings = [];
          alert("No bookings found");

        }

      }, error => {

        this.isLoading = false;
        console.error(error);

      });

  }

}