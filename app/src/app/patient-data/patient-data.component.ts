import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AdminService } from '../admin.service';
//import { forEach } from 'core-js/core/array';

@Component({
  selector: 'app-patient-data',
  templateUrl: './patient-data.component.html',
  styleUrls: ['./patient-data.component.css'],
})
export class PatientDataComponent implements OnInit {
  // [x: string]: string;
  attendanceData: any;
  data: any = [];
  filter: any = [];
  Name = '';
  searchText: any;
  p: any = 1;
  selectedFile = null;
  bName = '';
  src = 'http://localhost:3000/patient/image/';
  name = '';
  id: any;
  startDate: any = null;
  endDate: any = null;
  fData: any = [];
  fPlanData: any = [];
  fTimeData: any = [];
  isDisabled: any = false;
  totalTreatmentDays;
  presentDays;

filteredPatients: any[] = [];

  clinic:any =  [
    { name: 'Aaram' },
    { name: 'MaiClinic' },
    { name: 'ClinicalHypnotherapy' }
  ];

  menu: any = [
    { name: 'daily' },
    { name: 'weekly_2times' },
    { name: 'weekly' },
    { name: 'monthly' },
  ];

  timeSlot = [
    { name: '8:30 to 9' },
    { name: '9 to 9:30' },
    { name: '9:30 to 10' },
    { name: '10 to 10:30' },
    { name: '10:30 to 11' },
    { name: '11 to 11:30' },
    { name: '11:30 to 12' },
    { name: '12 to 12:30' },
    { name: '12:30 to 1' },
    { name: '1 to 1:30' },
    { name: '1:30 to 2' },
    { name: '2 to 2:30' },
    { name: '2:30 to 3' },
    { name: '3 to 3:30' },
    { name: '3:30 to 4' },
    { name: '4 to 4:30' },
    { name: '4:30 to 5' },
    { name: '5 to 5:30' },
    { name: '5:30 to 6' },
    { name: '6 to 6:30' },
    { name: '6:30 to 7' },
    { name: '7 to 7:30' },
    { name: '7:30 to 8' },
    { name: '8 to 8:30' }
    // "9:30","10:30","11:30","12:30","1:30","3:30","4:30","5:30","6:30",
  ];
  days: any = [
    { name: 'sunday' },
    { name: 'monday' },
    { name: 'tuesday' },
    { name: 'wednesday' },
    { name: 'thursday' },
    { name: 'friday' },
    { name: 'saturday' },
  ];

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private adminservice: AdminService,
    private activatedroute: ActivatedRoute,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.totalTreatmentDays =
      this.activatedRoute.snapshot.queryParams['totalTreamentDays'];
    this.presentDays = this.activatedRoute.snapshot.queryParams['presentDays'];
    console.log(this.totalTreatmentDays);

    this.loadData();
  }

  onSelect(event) {
    this.selectedFile = event.target.files[0];
  }

  onUploadBefore(id, event) {
    // const id = this.activatedRoute.snapshot.queryParams['patientId']
    // this.adminservice
    // .uploadBeforeVideo(id,this.selectedFile)
    // .subscribe(response=>{
    //   if(response['status'] == 'success'){
    //     this.toastr.success("image uploaded")
    //     this.router.navigate(["/patient-data"])
    //   }
    // })
    //  console.log(event.target.value)
    const tag = 'Before Treatment Video';
    this.router.navigate(['/review'], { queryParams: { id: id, tag: tag } });
  }

  onUploadAfter(id) {
    // const id = this.activatedRoute.snapshot.queryParams['patientId']
    // this.adminservice
    // .uploadAfterVideo(id,this.selectedFile)
    // .subscribe(response=>{
    //   if(response['status'] == 'success'){
    //     this.toastr.success("image uploaded")
    //     this.router.navigate(["/patient-data"])
    //   }
    // })
    const tag = 'After Treatment Video';
    this.router.navigate(['/review'], { queryParams: { id: id, tag: tag } });
  }
  uploadImage(id) {
    const tag = 'image';
    this.router.navigate(['/review'], { queryParams: { id: id, tag: tag } });
  }

  filterClinic(event){
    const n = event.target.value;
    console.log(n);
    if (this.startDate == null) {
      if (n == 0) {
        this.data = this.filter;
      } else {
        this.data = this.filter.filter(function (e) {
          // console.log(e.menu.name)
          return e.clinic == n;
        });
      }
    } else {
      if (n == 0) {
        this.data = this.fData;
        this.fPlanData = this.fData;
      } else {
        this.data = this.fData.filter(function (e) {
          // console.log(e.menu.name)
          return e.clinic == n;
        });
        this.fPlanData = this.data;
        // this.data=fData
      }
    }
  }

  filterEvent(event) {
    const n = event.target.value;

    // if(this.startDate != null){
    //   this.fData = this.data
    // }
    console.log(n);
    if (this.startDate == null) {
      if (n == 0) {
        this.data = this.filter;
      } else {
        this.data = this.filter.filter(function (e) {
          // console.log(e.menu.name)
          return e.Treatment_Plan == n;
        });
      }
    } else {
      if (n == 0) {
        this.data = this.fData;
        this.fPlanData = this.fData;
      } else {
        this.data = this.fData.filter(function (e) {
          // console.log(e.menu.name)
          return e.Treatment_Plan == n;
        });
        this.fPlanData = this.data;
        // this.data=fData
      }
    }
  }

  //  filterDate(event){
  //   console.log("event",event.target.value)
  //   this.startDate = event.target.value

  //  }

  filterTime(event: any) {
    const n = event.target.value;

    // if(this.startDate != null){
    //   this.fData = this.data
    // }
    console.log(n);
    if (this.startDate == null) {
      if (n == 0) {
        this.data = this.filter;
      } else {
        this.data = this.filter.filter(function (e) {
          // console.log(e.menu.name)
          return e.Time == n;
        });
      }
    } else {
      if (n == 0) {
        this.data = this.fData;
      } else {
        this.data = this.fPlanData.filter(function (e) {
          // console.log(e.menu.name)
          return e.Time == n;
        });
        // this.data=fData
      }
    }
  }

  filterDateFinal(event) {
    this.endDate = event.target.value;
    console.log(typeof this.endDate);
    if (this.endDate) {
      if (this.startDate > this.endDate) {
        this.toastr.error('end date must be greater than start date ');
      } else {
        this.adminservice
          .getDateFilter(this.startDate, this.endDate)
          .subscribe((response) => {
            this.data = response['data'];
            this.fData = this.data;
          });
      }
    } else {
      this.ngOnInit();
    }
  }

  onClick(name: any) {
    //  console.log(event);
    this.router.navigate(['/review'], { queryParams: { name: name } });
  }
  attendance(id: any, Name,start, end,rId,rAmount) {
    this.adminservice.getAtttendance(id).subscribe((response) => {
      this.attendanceData = response['data'];
    });

    const arrayOfValues: [] = this.attendanceData.map((person) => person.day);

    // const options = {queryParams: {words: arrayOfValues}};
    this.router.navigate(['/attendance'], {
      queryParams: { id: id, Name:Name, start: start, end: end, rId:rId, rAmount:rAmount},
    });
  }
  getAttendance(id) {}
  onChange(event) {
    console.log('onchange', event);
  }

  loadData() {
    this.adminservice.getData().subscribe((response) => {
      if (response['status'] == 'success') {
        this.data = response['data'];
        this.filter = this.data;
        this.fData = this.data;
        this.filteredPatients = this.data; // Initialize filteredPatients with the full data
        // console.log(this.data)
        // let valueArray= Object.values(this.data).filter(e=>{
        //   let value=Object.values(e)
        //   let d =value.filter(e1=>{
        //     e1.length>0
        //   })
        //   console.log(d)
        // })
        // let keyArray= Object.keys(this.data[0])
        // this.data=valueArray.filter(e=>{
        //   keyArray.forEach(k=>{

        //   })
        // })
        // console.log(keyArray)
        // console.log(valueArray)
        //         let fdata = keyArray.filter(e=>{
        //           let d=Object.values(e)
        //           return d.filter(e=>{
        // //let final= e.length>0
        //             console.log(e)
        //           })
        //         })
        // if(this.name != this.data[0]['image'] ){
        //   this.id=this.data[0]['image']
        //   this.src="http://localhost:3000/patient/image/"+this.id;
        // }
        // this.filter.forEach(element => {
        //   if(element.image != "")
        //   this.src=element.image
        // });
        // console.log(this.data[0])
      }
    });
  }

  findName() {
    console.log(this.Name);
    // const id = this.activatedroute.snapshot.queryParams['id']
    this.adminservice.getName(this.Name).subscribe((response) => {
      if (response['status'] == 'success') {
        this.data = response['data'];
        console.log(this.data['date']);
      }
    });
  }

  deleteReviewBefore(id) {
    this.adminservice.deleteReview(id, 'rBefore').subscribe((response) => {
      if (response['status'] == 'success') {
        this.data = response['data'];
        this.loadData();
      }
    });
  }
  deleteReviewAfter(id) {
    this.adminservice.deleteReview(id, 'After').subscribe((response) => {
      if (response['status'] == 'success') {
        this.data = response['data'];
        this.loadData();
      }
    });
  }

  deleteImage(id) {
    this.adminservice.deleteImage(id).subscribe((response) => {
      if (response['status'] == 'success') {
        this.data = response['data'];
        this.loadData();
      }
    });
  }
  deletePatient(id) {
    this.adminservice.deletePatient(id).subscribe((response) => {
      if (response['status'] == 'success') {
        this.loadData();
      }
    });
  }

  updatePatient(id) {
    this.router.navigate(['/patient'], { queryParams: { id: id } });
  }
  

applySearch() {

  if (!this.searchText || this.searchText.trim() === '') {
    this.filteredPatients = this.data;
  } else {

    const search = this.searchText.toLowerCase();

    this.filteredPatients = this.data.filter(patient =>
      patient.name?.toLowerCase().includes(search) ||
      patient.casePaperNO?.toString().toLowerCase().includes(search)
    );
  }

  this.p = 1; // reset pagination
}
}
