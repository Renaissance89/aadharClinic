import { Component, OnInit } from '@angular/core';
import { AdminService } from '../admin.service';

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
constructor(private bookingService: AdminService) {}
  ngOnInit() {
    this.generateTimeSlots();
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

generateNext52SameWeekday(startDateString: string) {

  let startDate = new Date(startDateString);

  let dateTimes: string[] = [];

  for (let i = 0; i < 52; i++) {

    let date = new Date(startDate);

    date.setDate(startDate.getDate() + (i * 7));

    let dateStr = this.formatDate(date);

    let dateTime = this.combineDateAndTime(dateStr, this.formData.timeSlot);

    dateTimes.push(dateTime);
  }

  this.formData.selectedDates = dateTimes;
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

  if (this.formData.scheduleType === 'OTHER' && this.formData.otherDate) {

    this.generateNext52SameWeekday(this.formData.otherDate);

  }

  console.log("Final DB value:");
  console.log(this.formData.selectedDates);
    this.bookingService.createBooking(this.formData)
    .subscribe({

      next: (res) => {

        console.log("Saved:", res);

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


}