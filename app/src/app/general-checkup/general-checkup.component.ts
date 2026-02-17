import { Component, OnInit } from '@angular/core';
import { AdminService } from '../admin.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-general-checkup',
  templateUrl: './general-checkup.component.html',
  styleUrls: ['./general-checkup.component.css']
})
export class GeneralCheckupComponent implements OnInit {

   formData: any = {
    name: '',
    mobile: '',
    timeSlot: '',
    scheduleType: '', // SINGLE VARIABLE
    otherDate: ''
  };

  bookingData: any[] = [];

 timeSlots: string[] = [];
 allBookings: any[] = [];

  filteredBookings: any[] = [];
constructor(private bookingService: AdminService,
            private toastr: ToastrService
) {}
  ngOnInit() {
    this.generateTimeSlots();
     this.loadBookings();
  }
    loadBookings() {

    this.bookingService.getAllBookings()
      .subscribe((response: any) => {

        if (response !== null) {

          this.allBookings = response;

          // Filter where otherDate is empty or null
          this.filteredBookings = this.allBookings.filter(
            booking => !booking.other_date || booking.other_date === ''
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

    if (type === 'SUNDAY') {
      this.generateNext52SundaysWithTime();
    }

  } else {

    this.formData.scheduleType = '';
    this.formData.selectedDates = [];
    this.formData.otherDate = '';

  }
}

generateNext52SundaysWithTime() {

  if (!this.formData.timeSlot) {
    alert("Please select time slot first");
    return;
  }

  let today = new Date();
  let sundays: string[] = [];

  // Find next Sunday
  let nextSunday = new Date(today);

  nextSunday.setDate(
    today.getDate() + ((7 - today.getDay()) % 7)
  );

  if (today.getDay() === 0) {
    nextSunday = new Date(today);
  }

  for (let i = 0; i < 52; i++) {

    let date = new Date(nextSunday);
    date.setDate(nextSunday.getDate() + (i * 7));

    let dateStr = this.formatDate(date);

    let dateTime = this.combineDateAndTime(
      dateStr,
      this.formData.timeSlot
    );

    sundays.push(dateTime);
  }

  this.formData.selectedDates = sundays;
}

// onDateChange() {

//   if (!this.formData.otherDate) return;

//   const date = new Date(this.formData.otherDate);

//   // Calculate week number in month
//   const weekNumber = Math.ceil(date.getDate() / 7);

//   this.formData.weekNumber = weekNumber;

//   console.log("Auto Week Number:", weekNumber);
// }

// generateNthWeekdayEveryMonth(startDateString: string) {

//   const startDate = new Date(startDateString);

//   const weekday = startDate.getDay();
//   const weekNumber = this.formData.weekNumber;

//   const dates: string[] = [];

//   for (let i = 0; i < 12; i++) {

//     const year = startDate.getFullYear();
//     const month = startDate.getMonth() + i;

//     const targetDate = this.getNthWeekdayOfMonth(
//       year,
//       month,
//       weekday,
//       weekNumber
//     );

//     if (targetDate) {

//       const dateStr = this.formatDate(targetDate);

//       const dateTime = this.combineDateAndTime(
//         dateStr,
//         this.formData.timeSlot
//       );

//       dates.push(dateTime);
//     }
//   }

//   this.formData.selectedDates = dates;
// }

  // ⭐ Generate next 52 Sundays
  generateNext52Sundays() {

    let today = new Date();

    let sundays: string[] = [];

    // find next sunday
    let nextSunday = new Date(today);

    nextSunday.setDate(
      today.getDate() + ((7 - today.getDay()) % 7)
    );

    // if today is sunday include today
    if (today.getDay() === 0) {
      nextSunday = new Date(today);
    }

    for (let i = 0; i < 52; i++) {

      let date = new Date(nextSunday);

      date.setDate(nextSunday.getDate() + (i * 7));

      sundays.push(this.formatDate(date));

    }

    // store as VARCHAR string
    this.formData.selectedDates = sundays.join(',');

  }


  formatDate(date: Date): string {

    let year = date.getFullYear();

    let month = (date.getMonth() + 1).toString().padStart(2, '0');

    let day = date.getDate().toString().padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

//   generateNext52SameWeekday(startDateString: string) {

//   let startDate = new Date(startDateString);

//   let dates: string[] = [];

//   for (let i = 0; i < 52; i++) {

//     let date = new Date(startDate);

//     // Add 7 days each time (same weekday)
//     date.setDate(startDate.getDate() + (i * 7));

//     dates.push(this.formatDate(date));
//   }

//   // Store as VARCHAR (comma separated)
//   this.formData.selectedDates = dates.join(',');
// }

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

// generateNext52SameWeekday(startDateString: string) {

//   let startDate = new Date(startDateString);

//   let dateTimes: string[] = [];

//   for (let i = 0; i < 52; i++) {

//     let date = new Date(startDate);

//     date.setDate(startDate.getDate() + (i * 7));

//     let dateStr = this.formatDate(date);

//     let dateTime = this.combineDateAndTime(dateStr, this.formData.timeSlot);

//     dateTimes.push(dateTime);
//   }

//   this.formData.selectedDates = dateTimes;
// }

formatDateTime(date: Date): string {

  let year = date.getFullYear();
  let month = (date.getMonth() + 1).toString().padStart(2, '0');
  let day = date.getDate().toString().padStart(2, '0');

  let hours = date.getHours().toString().padStart(2, '0');
  let minutes = date.getMinutes().toString().padStart(2, '0');
  let seconds = '00';

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

// generateThirdWeekdayEveryMonth(startDateString: string) {

//   if (!this.formData.timeSlot) {
//     alert("Please select time slot first");
//     return;
//   }

//   const startDate = new Date(startDateString);

//   const selectedWeekday = startDate.getDay(); 
//   // 0 = Sunday, 1 = Monday...

//   const selectedDates: string[] = [];

//   const monthsToGenerate = 12; // 1 year (change if needed)

//   for (let i = 0; i < monthsToGenerate; i++) {

//     const year = startDate.getFullYear();
//     const month = startDate.getMonth() + i;

//     const targetDate = this.getNthWeekdayOfMonth(
//       year,
//       month,
//       selectedWeekday,
//       this.formData.weekNumber
//     );

//     if (targetDate) {

//       const dateStr = this.formatDate(targetDate);

//       const dateTime = this.combineDateAndTime(
//         dateStr,
//         this.formData.timeSlot
//       );

//       selectedDates.push(dateTime);
//     }
//   }

//   this.formData.selectedDates = selectedDates;
// }

// getNthWeekdayOfMonth(
//   year: number,
//   month: number,
//   weekday: number,
//   nth: number
// ): Date | null {

//   const firstDayOfMonth = new Date(year, month, 1);

//   const firstWeekdayOffset =
//     (7 + weekday - firstDayOfMonth.getDay()) % 7;

//   const dayOfMonth = 1 + firstWeekdayOffset + (nth - 1) * 7;

//   const result = new Date(year, month, dayOfMonth);

//   if (result.getMonth() !== month) {
//     return null;
//   }

//   return result;
// }



onSubmit(userForm: any) {

  if (this.formData.scheduleType === 'OTHER' && this.formData.otherDate) {

    // this.onDateChange(this.formData.otherDate);

  }

  console.log("Final DB value:");
  console.log(this.formData.selectedDates);
    this.bookingService.createBooking(this.formData)
    .subscribe({

      next: (res) => {

        console.log("Saved:", res);
        this.toastr.success("Booking created successfully!");
        userForm.resetForm();
        this.formData.selectedDates = [];
        this.loadBookings();

      },

      error: (err) => {

        console.error(err);

      }

    });
}

getAllBookings() {
  this.bookingService.getAllBookings()
  .subscribe(data => {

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
      weekNumber
    );

    if (targetDate) {

      const dateStr = this.formatDate(targetDate);

      const dateTime = this.combineDateAndTime(
        dateStr,
        this.formData.timeSlot
      );

      dates.push(dateTime);
    }
  }

  // ⭐ SAVE HERE
  this.formData.selectedDates = dates;

  console.log("Generated Dates:", this.formData.selectedDates);
}
getNthWeekdayOfMonth(
  year: number,
  month: number,
  weekday: number,
  nth: number
): Date | null {

  const firstDay = new Date(year, month, 1);

  const offset =
    (7 + weekday - firstDay.getDay()) % 7;

  const dayOfMonth = 1 + offset + (nth - 1) * 7;

  const result = new Date(year, month, dayOfMonth);

  if (result.getMonth() !== month) {
    return null;
  }

  return result;
}
}