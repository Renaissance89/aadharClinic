import { Component, OnInit } from '@angular/core';
import { AdminService } from '../admin.service';

@Component({
  selector: 'app-patient-count',
  templateUrl: './patient-count.component.html',
  styleUrls: ['./patient-count.component.css']
})
export class PatientCountComponent implements OnInit {

  constructor(    private adminService: AdminService,) { }

    patientList:any = [];
    searchText: any;

  ngOnInit(): void {
    this.monthlyPatientList();
  }

    monthlyPatientList(){
    this.adminService.getDataLimited().subscribe((response) => {
      this.patientList = response['data'];
       console.log(this.patientList);
    });
   
  }


}
