import { Component, OnInit } from '@angular/core';
import { AdminService } from '../admin.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-general-checkup',
  templateUrl: './general-checkup.component.html',
  styleUrls: ['./general-checkup.component.css'],
})
export class GeneralCheckupComponent implements OnInit {
  formData: any = {
    name: '',
    mobile: '',
    timeSlot: '',
    scheduleType: '', // SINGLE VARIABLE
    otherDate: '',
  };

  bookingData: any[] = [];

  timeSlots: string[] = [];
  allBookings: any[] = [];
  editId: number | null = null;

  editData: any = {
    name: '',
    mobile: ''
  };


  filteredBookings: any[] = [];
  constructor(
    private bookingService: AdminService,
    private toastr: ToastrService,
  ) {}
  ngOnInit() {
    this.generateTimeSlots();
    this.loadBookings();
  }
  editBooking(member: any) {

  this.editId = member.id;

  this.editData = {
    name: member.name,
    mobile: member.mobile
  };

}
cancelEdit() {

  this.editId = null;

}
updateBooking(id: number) {

  this.bookingService.updateBookingWithoutDate(id, this.editData)
    .subscribe({

      next: () => {

        this.toastr.success("Updated successfully");

        this.editId = null;

        this.loadBookings();

      },

      error: () => {

        this.toastr.error("Update failed");

      }

    });

}
deleteBooking(id: number) {

  if (!confirm("Are you sure you want to delete?")) {
    return;
  }

  this.bookingService.deleteBooking(id)
    .subscribe({

      next: () => {

        this.toastr.success("Deleted successfully");

        this.loadBookings();

      },

      error: () => {

        this.toastr.error("Delete failed");

      }

    });

}

  loadBookings() {
    this.bookingService.getAllBookings().subscribe((response: any) => {
      if (response !== null) {
        this.allBookings = response;

        // Filter where otherDate is empty or null
        this.filteredBookings = this.allBookings.filter(
          (booking) => !booking.other_date || booking.other_date === '',
        );
      }
    });
  }
  generateTimeSlots() {
    let startHour = 8;
    let endHour = 19;

    for (let hour = startHour; hour <= endHour; hour++) {
      for (let min of [0, 30]) {
        if (hour === endHour && min > 0) break;

        let h = hour % 12 || 12;
        let ampm = hour < 12 ? 'AM' : 'PM';
        let minutes = min === 0 ? '00' : '30';

        this.timeSlots.push(`${h}:${minutes} ${ampm}`);
      }
    }
  }

  onScheduleChange(type: string, event: any) {
    if (event.target.checked) {
      this.formData.scheduleType = type;

      // if (type === 'SUNDAY') {
      //   this.generateNext52SundaysWithTime();
      // }
    } else {
      this.formData.scheduleType = '';
      this.formData.selectedDates = [];
      this.formData.otherDate = '';
    }
  }

  
 

  formatDate(date: Date): string {
    let year = date.getFullYear();

    let month = (date.getMonth() + 1).toString().padStart(2, '0');

    let day = date.getDate().toString().padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

 

  combineDateAndTime(dateString: string, timeSlot: string): string {
    let date = new Date(dateString);

    let [time, modifier] = timeSlot.split(' ');
    let [hours, minutes] = time.split(':');

    let h = parseInt(hours, 10);

    if (modifier === 'PM' && h < 12) h += 12;
    if (modifier === 'AM' && h === 12) h = 0;

    date.setHours(h);
    date.setMinutes(parseInt(minutes, 10));
    date.setSeconds(0);

    return this.formatDateTime(date);
  }

  

  formatDateTime(date: Date): string {
    let year = date.getFullYear();
    let month = (date.getMonth() + 1).toString().padStart(2, '0');
    let day = date.getDate().toString().padStart(2, '0');

    let hours = date.getHours().toString().padStart(2, '0');
    let minutes = date.getMinutes().toString().padStart(2, '0');
    let seconds = '00';

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  }

  
  onSubmit(userForm: any) {
    console.log('Final DB value:');
    console.log(this.formData.selectedDates);
    this.bookingService.createBooking(this.formData).subscribe({
      next: (res) => {
        console.log('Saved:', res);
        this.toastr.success('Booking created successfully!');
        userForm.resetForm();
        //this.formData.selectedDates = [];
        this.loadBookings();
      },

      error: (err) => {
        console.error(err);
      },
    });
  }

  getAllBookings() {
    this.bookingService.getAllBookings().subscribe((data) => {
      console.log(data);
      this.bookingData = data;
    });
  }
onDateChange() {

  if (!this.formData.otherDate || !this.formData.timeSlot) {
    return;
  }

  this.generateNthWeekdayEveryMonth(this.formData.otherDate);

}

  generateNthWeekdayEveryMonth(startDateString: string) {
    const startDate = new Date(startDateString);

    const weekday = startDate.getDay(); // Sunday=0
    const weekNumber = Math.ceil(startDate.getDate() / 7);

    const dates: string[] = [];

    const monthsToGenerate = 12; // 1 year

    for (let i = 0; i < monthsToGenerate; i++) {
      const year = startDate.getFullYear();
      const month = startDate.getMonth() + i;

      const targetDate = this.getNthWeekdayOfMonth(
        year,
        month,
        weekday,
        weekNumber,
      );

      if (targetDate) {
        const dateStr = this.formatDate(targetDate);

        const dateTime = this.combineDateAndTime(
          dateStr,
          this.formData.timeSlot,
        );

        dates.push(dateTime);
      }
    }

    // ⭐ SAVE HERE
    this.formData.selectedDates = dates;

    console.log('Generated Dates:', this.formData.selectedDates);
  }
  getNthWeekdayOfMonth(
    year: number,
    month: number,
    weekday: number,
    nth: number,
  ): Date | null {
    const firstDay = new Date(year, month, 1);

    const offset = (7 + weekday - firstDay.getDay()) % 7;

    const dayOfMonth = 1 + offset + (nth - 1) * 7;

    const result = new Date(year, month, dayOfMonth);

    if (result.getMonth() !== month) {
      return null;
    }

    return result;
  }
}
