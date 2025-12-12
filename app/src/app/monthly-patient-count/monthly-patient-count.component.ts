import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AdminService } from '../admin.service';
import { HttpClient } from '@angular/common/http';
import { cl } from '@fullcalendar/core/internal-common';

@Component({
  selector: 'app-monthly-patient-count',
  templateUrl: './monthly-patient-count.component.html',
  styleUrls: ['./monthly-patient-count.component.css']
})
export class MonthlyPatientCountComponent implements OnInit {


  // constructor() { }

  // ngOnInit(): void {
  // }
 name: string;

  // persons: any = [];

  p:number=1;

  month: any;
  date:any;
 // patientList = [];
  patientList:any = [];

  constructor(
   // private router: Router,
    private toastr: ToastrService,
    private adminService: AdminService,
    private http: HttpClient,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {


    //this.persons
  }

  monthlyPatientList(){
        console.log(this.month);
    this.adminService.getMonthlyPatientsList(this.month).subscribe((response) => {
      this.patientList = response['data'];
       console.log(this.patientList);
    });
   
  }

  dailyPatientsList() {
    console.log(this.date);
    this.adminService.getDailyPatientsList(this.date).subscribe((response)=>{
      this.patientList = response['data'];
    })
}

}
