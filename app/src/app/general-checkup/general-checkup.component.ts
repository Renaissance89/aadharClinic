import { Component, OnInit } from '@angular/core';
import { AdminService } from '../admin.service';
import { ToastrService } from 'ngx-toastr';
import { cl } from '@fullcalendar/core/internal-common';

@Component({
  selector: 'app-general-checkup',
  templateUrl: './general-checkup.component.html',
  styleUrls: ['./general-checkup.component.css'],
})
export class GeneralCheckupComponent implements OnInit {
formData: any = {
  id: null,
  name: '',
  mobile: '',
  timeSlot: '',
  scheduleType: '',
  otherDate: '',
  selectedDates: []   // IMPORTANT
};
  isEditMode: boolean = false;

  showWithoutDate: boolean = true;

  displayBookings: any[] = [];

  allBookings: any[] = [];

  filteredBookings: any[] = [];

  bookingData: any[] = [];

  timeSlots: string[] = [];

  editId: number | null = null;

  editData: any = {
    name: '',
    mobile: ''
  };



  constructor(
    private bookingService: AdminService,
    private toastr: ToastrService,
  ) {}
  ngOnInit() {
    this.generateTimeSlots();
    this.loadBookings();
  }
  toggleData() {

  this.showWithoutDate = !this.showWithoutDate;

  this.filterBookings();

}
filterBookings() {

  this.displayBookings = this.allBookings.filter(booking => {

    const date = booking.other_date;

    const isValid =
      date &&
      date !== '' &&
      date !== null &&
      date !== '0000-00-00';

    return this.showWithoutDate ? !isValid : isValid;

  });
  console.log(this.displayBookings);

}



// editBooking(member: any) {

//   this.formData.id = member.id;

//   this.formData.name = member.name;

//   this.formData.mobile = member.mobile;

//   this.formData.otherDate = member.other_date;

//   this.formData.timeSlot = member.timeSlot;

//   this.formData.scheduleType = 'OTHER';

//   // generate dates immediately
//   this.generateNthWeekdayEveryMonth(
//     this.formData.otherDate
//   );

//   window.scrollTo(0, 0);
// }
editBooking(member: any) {

  this.isEditMode = true;

if(member.other_date && member.other_date !== '' && member.other_date !== null && member.other_date !== '0000-00-00') {

  const isoDate = member.other_date;

const date = new Date(isoDate);

const formattedDate = date.toLocaleDateString('en-CA', {
  timeZone: 'Asia/Kolkata'
});


member.other_date = formattedDate;
}
  


// 2026-02-16


  this.formData = {

    id: member.id,
    name: member.name,
    mobile: member.mobile,
    otherDate: member.other_date,
    timeSlot: member.time_slot,
    scheduleType: member.other_date ? 'OTHER' : '',
    selectedDates: []

  };

  window.scrollTo({ top: 0, behavior: 'smooth' });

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

  // loadBookings() {
  //   this.bookingService.getAllBookings().subscribe((response: any) => {
  //     if (response !== null) {
  //       this.allBookings = response;

  //       // Filter where otherDate is empty or null
  //       this.filteredBookings = this.allBookings.filter(
  //         (booking) => !booking.other_date || booking.other_date === '',
  //       );
  //     }
  //   });
  // }
  loadBookings() {

  this.bookingService.getAllBookings()
    .subscribe((response: any) => {

      this.allBookings = response;

      this.filterBookings();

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

  
// onSubmit(userForm: any) {

//   if (this.formData.otherDate && this.formData.timeSlot) {

//     this.generateNthWeekdayEveryMonth(
//       this.formData.otherDate
//     );

//   }

//   console.log("Sending data:", this.formData);

//   if (this.formData.id) {

//     // UPDATE
//     this.bookingService.updateBooking(this.formData.id, this.formData)
//       .subscribe(res => {

//         this.toastr.success("Updated successfully");

//         this.resetForm(userForm);

//         this.loadBookings();

//       });

//   }
//   else {

//     // CREATE
//     this.bookingService.createBooking(this.formData)
//       .subscribe(res => {

//         this.toastr.success("Created successfully");

//         this.resetForm(userForm);

//         this.loadBookings();

//       });

//   }

// }
// resetForm(userForm: any) {

//   userForm.resetForm();

//   this.formData = {

//     id: null,
//     name: '',
//     mobile: '',
//     timeSlot: '',
//     scheduleType: '',
//     otherDate: '',
//     selectedDates: []

//   };

// }
onSubmit(userForm: any) {

  // IF user selected date
  if (this.formData.otherDate && this.formData.timeSlot) {

    // 🔥 CALL EXISTING FUNCTION
    this.generateNthWeekdayEveryMonth(
      this.formData.otherDate
    );
  }

  if (this.formData.id) {

    // UPDATE
    this.bookingService
      .updateBooking(this.formData.id, this.formData)
      .subscribe(res => {

        alert("Updated Successfully");

        this.resetForm(userForm);
        this.loadBookings();

      });

  } else {

    // CREATE
    this.bookingService
      .createBooking(this.formData)
      .subscribe(res => {

        alert("Created Successfully");

        this.resetForm(userForm);
        this.loadBookings();

      });

  }
}

resetForm(userForm: any) {

  userForm.resetForm();

  this.isEditMode = false;

  this.formData = {

    id: null,
    name: '',
    mobile: '',
    timeSlot: '',
    scheduleType: '',
    otherDate: '',
    selectedDates: []

  };

}



  getAllBookings() {
    this.bookingService.getAllBookings().subscribe((data) => {
      console.log(data);
      this.bookingData = data;
    });
  }
onDateChange() {

  if (this.formData.otherDate && this.formData.timeSlot) {

    this.generateNthWeekdayEveryMonth(
      this.formData.otherDate
    );

  }

}


generateNthWeekdayEveryMonth(startDateString: string) {

  if (!startDateString || !this.formData.timeSlot) {
    return;
  }

  const startDate = new Date(startDateString);

  const weekday = startDate.getDay();

  const weekNumber = Math.ceil(startDate.getDate() / 7);

  const dates: string[] = [];

  for (let i = 0; i < 12; i++) {

    const targetDate = this.getNthWeekdayOfMonth(
      startDate.getFullYear(),
      startDate.getMonth() + i,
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

  this.formData.selectedDates = dates;

  console.log("Generated Dates:", dates);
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
