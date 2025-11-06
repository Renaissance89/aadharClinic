import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AdminService } from '../admin.service';
import { v4 as uuidv4 } from 'uuid';
//calender
import {
  CalendarOptions,
  DateSelectArg,
  EventClickArg,
  EventApi,
  EventInput,
  EventSourceInput,
} from '@fullcalendar/core';
import interactionPlugin from '@fullcalendar/interaction';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import { cl } from '@fullcalendar/core/internal-common';
// import { cl, s } from '@fullcalendar/core/internal-common';
// import { title } from 'process';
// import { start } from 'repl';
// import { INITIAL_EVENTS, createEventId } from './event-utils';

@Component({
  selector: 'app-attendance',
  templateUrl: './attendance.component.html',
  styleUrls: ['./attendance.component.css'],
})
export class AttendanceComponent implements OnInit {
  goBack() {
    this.router.navigate(['/patient-data'], {
      queryParams: {
        totalTreamentDays: this.totalTreamentDays,
        presentDays: this.presentDays,
      },
    });
  }
  totalTreamentDays;
  presentDays;
  regex;

  // INITIAL_EVENTS: EventSourceInput;
  showEvents() {
    // setTimeout(() => {
    this.adminservice.getAtttendance(this.id).subscribe((response) => {
      this.dateArray = response['data'];
    });
    // }, 1500);

    this.dateArray = this.dateArray.map((person) => ({
      id: person.id,
      title: person.title,
      start: person.day,
      end: person.end,
    }));
    console.log(this.dateArray,'zzzzz');
    this.presentDays = this.dateArray.filter((word) =>
      word.title.includes('p') || word.title.includes('P')
    ).length;
    //calculate abset days

    // this.dateArray.forEach(element => {
    //   this.calendarOptions={
    //     eventAdd:
    //   }

    // });

    this.calendarOptions = {
      events: this.dateArray,
    };
  }

  updateEndDate() {
    const absentDays = this.dateArray.filter((word) =>
      word.title.includes('a') || word.title.includes('A')
    ).length;
    const result = new Date(this.endDate);
    this.endDate = new Date(this.endDate);
    console.log(result, 'before');
    this.endDate.setDate(result.getDate() + absentDays);
    this.endDate = this.formatDate(this.endDate);
    console.log(this.endDate);

    this.adminservice
      .updateEndDate(this.endDate, this.id)
      .subscribe((response) => {
        if (response['status'] == 'success') {
          this.toastr.success('Attendace added', '', { progressBar: true });
        }
      });
  }

  formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  eventGuid = 0;
  id: any;
  dateArray: any; //=this.activatedRoute.queryParamMap.subscribe(params=>this.dateArray=params.getAll('words').map((x)=>({title:"p",start:x})))
  TODAY_STR = new Date().toISOString().replace(/T.*$/, ''); // YYYY-MM-DD of today
  startDate = this.activatedRoute.snapshot.queryParams['start'];
  endDate = this.activatedRoute.snapshot.queryParams['end'];
  rAmount=this.activatedRoute.snapshot.queryParams['rAmount'];
  rId=this.activatedRoute.snapshot.queryParams['rId'];
  pName = this.activatedRoute.snapshot.queryParams['Name'];
  iTitle: any = '';
  iStart: any = null;
  percentage;

  ngOnInit(): void {
    this.id = this.activatedRoute.snapshot.queryParams['id'];
    // this.activatedRoute.queryParamMap.subscribe(params=>this.dateArray=params.getAll('words'));
    // this.activatedRoute.queryParamMap.subscribe(params=>this.dateArray=params.getAll('words').map((x)=>({title:"p",start:x}))).unsubscribe()

    //this.getData();
    //----------------------------
    // this.getAttendance();
    this.calculateDays();
    if(this.rId != undefined){
      this.adminservice.getPercentage(this.rId).subscribe((response)=>{
        this.percentage=response['data'][0]["percentage"]
        console.log("Percentage ---------",this.percentage);
      })
    }

  }
  calculateDays() {
    let date1 = new Date(this.startDate);
    let date2 = new Date(this.endDate);
    // this.endDate = this.formatDate(this.endDate)
    let Difference_In_Time = date2.getTime() - date1.getTime();

    // Calculating the no. of days between
    // two dates
    this.totalTreamentDays = Math.round(
      Difference_In_Time / (1000 * 3600 * 24)
    );
    console.log(this.dateArray);

    console.log(this.presentDays);
  }

  getData() {
    this.adminservice.getId(this.id).subscribe((response) => {
      const data = response['data'];
    });

  }
  calendarVisible = true;
  defaultVisible = true;

  INITIAL_EVENTS: EventInput[] = [
    {
      // id: this.createEventId(),
      title: 'Treatment started',
      start: this.startDate,
    },
    {
      // id: this.createEventId(),
      title: 'Treatment end',
      start: this.endDate,
    },
  ];
  calendarOptions: CalendarOptions = {
    plugins: [interactionPlugin, dayGridPlugin, timeGridPlugin, listPlugin],
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek',
    },
    initialView: 'dayGridMonth',
    initialEvents: this.INITIAL_EVENTS, // alternatively, use the `events` setting to fetch from a feed
    weekends: true,
    editable: true,
    selectable: true,
    selectMirror: true,
    dayMaxEvents: true,
    select: this.handleDateSelect.bind(this),
    eventClick: this.handleEventClick.bind(this),
    eventsSet: this.handleEvents.bind(this),
    /* you can update a remote database when these fire:
    eventAdd:
    eventChange:
    eventRemove:
    */
  };

  currentEvents: EventApi[] = [];

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private adminservice: AdminService,
    private activatedroute: ActivatedRoute,
    private toastr: ToastrService,
    //calender
    private changeDetector: ChangeDetectorRef
  ) {
    // this.getData();
    this.id = this.activatedRoute.snapshot.queryParams['id'];
  }
  getAttendance() {
    this.adminservice.getAtttendance(this.id).subscribe((response) => {
      const data = response['data'];
      // this.INITIAL_EVENTS=data
      //this.iStart = data[0].day;
    });
    // window.location.reload();
  }
  //calender
  handleCalendarToggle() {
    this.calendarVisible = !this.calendarVisible;
  }

  handleWeekendsToggle() {
    const { calendarOptions } = this;
    calendarOptions.weekends = !calendarOptions.weekends;
  }

  handleDefaultToggle() {
    if (this.defaultVisible) {
      this.calendarOptions = {
        events: this.INITIAL_EVENTS,
      };
      this.defaultVisible = false;
    } else {
      this.calendarOptions = {
        events: this.dateArray,
      };
      this.defaultVisible = true;
    }
  }

  handleDateSelect(selectInfo: DateSelectArg) {
    const title = prompt('Please enter a new title for your event');
    const calendarApi = selectInfo.view.calendar;

    calendarApi.unselect(); // clear date selection

    if (title) {
      let eId = uuidv4();
      let startE = selectInfo.startStr;
      let endE = selectInfo.endStr;
      let titleE = title;

      calendarApi.addEvent({
        id: eId,
        title: titleE,
        start: startE,
        end: endE,
        allDay: selectInfo.allDay,
      });

      let matches = parseInt(title.replace(/[^0-9]/g, ''));

      if (Number.isNaN(matches)) {
        this.adminservice
          .addAttendance(eId, title, startE, endE, this.id,this.rId)
          .subscribe((response) => {
            if (response['status'] == 'success') {
              this.toastr.success('Attendace added', '', { progressBar: true });
            }
          });
      } else {
        // let amount=matches
       // let amount = parseInt(title.replace(/[^0-9]/g, ''));
        // if (amount > 0) {
          if(matches>0 && this.rId>0){
            this.rAmount=parseInt(this.rAmount);
            matches>0?this.rAmount = this.rAmount + (matches*this.percentage/100):this.rAmount;
           // this.rAmount = this.rAmount + this.rAmount / 10;
            this.adminservice
              .updateAmount(this.rId, this.rAmount)
              .subscribe((response) => {
                if (response['status'] == 'success') {
                  this.toastr.success('referrer amount updated', '', {
                    progressBar: true,
                  });
                }
              });
          }

        // } else {
          this.adminservice
            .addAttendance(eId, title, startE, endE, this.id,this.rId)
            .subscribe((response) => {
              if (response['status'] == 'success') {
                this.toastr.success('payment successful', '', {
                  progressBar: true,
                });
              }
            });
        // }
      }

      if (title == 'a') {
        // const absentDays = this.dateArray.filter((word) => word.title.includes('a')).length
        const result = new Date(this.endDate);
        this.endDate = new Date(this.endDate);
        console.log(result, 'before');
        this.endDate.setDate(result.getDate() + 1);
        this.endDate = this.formatDate(this.endDate);
        console.log(this.endDate);

        this.adminservice
          .updateEndDate(this.id, this.endDate)
          .subscribe((response) => {
            if (response['status'] == 'success') {
              this.toastr.warning('endDateUpdated', '', { progressBar: true });
            }
          });
      }
    }
  }

  handleEventClick(clickInfo: EventClickArg) {
    if (
      confirm(
        `Are you sure you want to delete the event '${clickInfo.event.title}'`
      )
    ) {
      clickInfo.event.remove();
      this.adminservice
        .deleteAttendance(clickInfo.event.id)
        .subscribe((response) => {
          if (response['status'] == 'success') {
            this.toastr.error('Record Deleted', '', { progressBar: true });
          }
        });
      if (clickInfo.event.title == 'a') {
        const result = new Date(this.endDate);
        this.endDate = new Date(this.endDate);
        console.log(result, 'before');
        this.endDate.setDate(result.getDate() - 1);
        this.endDate = this.formatDate(this.endDate);
        console.log(this.endDate);

        this.adminservice
          .updateEndDate(this.id, this.endDate)
          .subscribe((response) => {
            if (response['status'] == 'success') {
              this.toastr.warning('endDateUpdated', '', { progressBar: true });
            }
          });
      }
    }
  }

  handleEvents(events: EventApi[]) {
    this.currentEvents = events;
    this.changeDetector.detectChanges();
  }

  createEventId() {
    return String(this.eventGuid++);
  }
}
