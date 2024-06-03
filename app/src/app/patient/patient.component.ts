import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from '../admin.service';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { NgForm } from '@angular/forms';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { element } from 'protractor';

@Component({
  selector: 'app-patient',
  templateUrl: './patient.component.html',
  styleUrls: ['./patient.component.css'],
})
export class PatientComponent implements OnInit {
  // ngOnInit(): void {
  //   throw new Error('Method not implemented.');
  // }

  // @ViewChild('patientForm',null)pForm:NgForm;

  // contact:contact;

  // this.contact={
  //   Name: "";
  //   Address : ""
  //   Age:number;
  //   Phone:number;
  //   History:string;
  //   Disease : ""
  //   Treatment_Plan:"";
  //   isPresent:false;
  //   rId:any;
  //   prop : " " ;
  //   model : " " ;
  //   index:number;
  //   time :"";
  //   day:"";
  //   day1:"";
  //   time1:"";
  //   date:"";
  //   session:"";
  //   review:"";
  //   Points:string;
  // }

  Name: string = '';
  treatmentType = '';
  Address = '';
  Age: number;
  Phone: number;
  History: string = '';
  // Disease = ""
  Treatment_Plan = '';
  isPresent = false;
  rId: any;
  prop = ' ';
  model = ' ';
  index: number;
  time = '';
  day = '';
  day1 = '';
  time1 = '';
  date = '';
  session = '';
  review = '';
  Points = '';
  closeResult = '';
  vName = '';
  pid = this.activatedRoute.snapshot.queryParams['id'];
  user: any;
  other = false;
  startDate: Date;
  endDate: Date;

  itemName: boolean = false;
  // Treatment: string[];
  Treatment = new Array<string>();
  Disease = new Array<string>();
  oldD = '';
  currentDisease = new Array<String>();

  menu = [
    { name: 'Daily' },
    { name: 'Weekly(2 Times)' },
    { name: 'Weekly' },
    { name: 'Monthly' },
  ];
  days = [
    { name: 'sunday' },
    { name: 'monday' },
    { name: 'tuesday' },
    { name: 'wednesday' },
    { name: 'thursday' },
    { name: 'friday' },
    { name: 'saturday' },
  ];

  // treatmentPlan=[]
  arr = new Array<string>();

  treatmentPlan = [
    { name: 'methi', a: false },
    { name: 'magnet', a: false },
    { name: 'talya', a: false },
    { name: 'tup', a: false },
    { name: 'remove toxins', a: false },
  ];

  // Disease1 = [
  //   { id:1,name: '' },
  //   { id:2,name: 'Deep Un consciousness - GV19 BY' },
  //   { id:3,name: 'Headache - G41 BW' },
  //   { id:4,name: 'Neck pain - TW13 BW P7FW  LI 1name BW  TW12 BW' },
  //   { id:5,name: 'Shoulder pain - B5 FWTW3BWLI7BW' },
  //   { id:6,name: 'Parkinson - 87FW' },
  //   { id:7,name: 'Paralysis of one side of body - LIVGFY  ' },
  //   { id:8,name: 'Elbow Pain - LV6FWTW5 BW ' },
  //   { id:9,name: 'Hand & Finger Pain - 517 BW L LI 13 BWsilo B10 LU6FW ' },
  //   { id:10,name: 'Back pain (upper & mid) GV10 810B11 BWB13 BY GV1BW ' },
  //   { id:11,name: 'Lower Back Pain K3FYB30 BWGV26FWB64 BY GVI BW ' },
  //   { id:12,name: 'Buttocks Problem/pain 851 (masaj) ' },
  //   { id:13,name: 'HIP Joint Pain CV6 FY' },
  //   { id:14,name: 'sciatica pain G33BY  G30BW' },
  //   { id:15,name: 'knee pain ST45 BW LIVE 7FW' },
  //   { id:16,name: 'Feet (Pain/heaviness/Numbness) - B61 BY' },
  //   { id:17,name: 'Pain in calf ST-4S BW  B57BW  G39BW  G32By' },
  //   { id:18,name: 'Pain in foot ST-4S BW  8593W  G37 BW: G42 BW  ST31 BW ST42BAY ' },
  //   { id:19,name: 'General Cramps - LIV 3 FW ' },
  //   { id:20,name: 'Ankle pain G37 BW' },
  //   { id:21,name: 'Heal Pain ST43 BW' },
  //   { id:22,name: 'Hot soles B 67 BW ' },
  //   { id:23,name: 'Sensation of small insects creeping all over the body ST32 BY ' },
  //   { id:24,name: 'Internal Inflamnation (anywhere in body)SP6 FW' },
  //   { id:25,name: 'Anal Fissure CV1ZFW  CV6FY  K7FY  G38 BW ' },
  //   { id:26,name: 'Anal Fistula = SPS FW ' },
  //   { id:27,name: 'Other' }
  // ]
  // Disease1 = [
  //   { name: '' },
  //   { name: 'Deep Un consciousness - GV19 BY' },
  //   { name: 'Headache - G41 BW' },
  //   { name: 'Neck pain - TW13 BW, P7FW, LI 10 BW, TW12 BW' },
  //   { name: 'Shoulder pain - B5 FW, TW3BW, LI7BW' },
  //   { name: 'Parkinson - 87FW' },
  //   { name: 'Paralysis of one side of body - LIVGFY  ' },
  //   { name: 'Elbow Pain - LV6FW, TW5 BW ' },
  //   { name: 'Hand & Finger Pain - 517 BW L LI 13 BW, silo B10 LU6FW ' },
  //   { name: 'Back pain (upper & mid) GV10 810, B11 BW, B13 BY GV1BW ' },
  //   { name: 'Lower Back Pain K3FY, B30 BW, GV26FW, B64 BY GVI BW ' },
  //   { name: 'Buttocks Problem/pain 851 (masaj) ' },
  //   { name: 'HIP Joint Pain CV6 FY' },
  //   { name: 'sciatica pain G33BY, G30BW' },
  //   { name: 'knee pain ST45 BW, LIVE 7FW' },
  //   { name: 'Feet (Pain/heaviness/Numbness) - B61 BY' },
  //   { name: 'Pain in calf ST-4S BW, B57BW, G39BW, G32By' },
  //   { name: 'Pain in foot ST-4S BW, 8593W, G37 BW, G42 BW, ST31 BW ST42BAY ' },
  //   { name: 'General Cramps = LIV 3 FW ' },
  //   { name: 'Ankle pain G37 BW' },
  //   { name: 'Heal Pain ST43 BW' },
  //   { name: 'Hot soles B 67 BW ' },
  //   { name: 'Sensation of small insects creeping all over the body ST32 BY ' },
  //   { name: 'Internal Inflamnation (anywhere in body)SP6 FW' },
  //   { name: 'Anal Fissure CV1ZFW, CV6FY, K7FY, G38 BW ' },
  //   { name: 'Anal Fistula = SPS FW ' },
  //   { name: 'Other' },
  // ]
  Disease1 = [
    { name: '' },
    { name: 'Deep Un consciousness - GV19 BY' },
    { name: 'Headache - G41 BW' },
    { name: 'Neck pain - TW13 BW/ P7FW/ LI 10 BW/ TW12 BW' },
    { name: 'Shoulder pain - B5 FW/ TW3BW/ LI7BW' },
    { name: 'Parkinson - 87FW' },
    { name: 'Paralysis of one side of body - LIVGFY  ' },
    { name: 'Elbow Pain - LV6FW/ TW5 BW ' },
    { name: 'Hand & Finger Pain - 517 BW L LI 13 BW/ silo B10 LU6FW ' },
    { name: 'Back pain (upper & mid) GV10 810/ B11 BW/ B13 BY GV1BW ' },
    { name: 'Lower Back Pain K3FY/ B30 BW / GV26FW/ B64 BY GVI BW ' },
    { name: 'Buttocks Problem/pain 851 (masaj) ' },
    { name: 'HIP Joint Pain CV6 FY' },
    { name: 'sciatica pain G33BY/ G30BW' },
    { name: 'knee pain ST45 BW/ LIVE 7FW' },
    { name: 'Feet (Pain/heaviness/Numbness) - B61 BY' },
    { name: 'Pain in calf ST-4S BW / B57BW/ G39BW/ G32By' },
    { name: 'Pain in foot ST-4S BW/ 8593W / G37 BW/ G42 BW/ ST31 BW ST42BAY ' },
    { name: 'General Cramps = LIV 3 FW ' },
    { name: 'Ankle pain G37 BW' },
    { name: 'Heal Pain ST43 BW' },
    { name: 'Hot soles B 67 BW ' },
    { name: 'Sensation of small insects creeping all over the body ST32 BY ' },
    { name: 'Internal Inflamnation (anywhere in body)SP6 FW' },
    { name: 'Anal Fissure CV1ZFW/ CV6FY/ K7FY/ G38 BW ' },
    { name: 'Anal Fistula = SPS FW ' },
    { name: 'Other' },
  ];
  diseaseData;
  // Disease1 = [
  //   { name: '' },
  //   { name: 'other' },
  //   { name: 'BackPain' },
  //   { name: 'daviGoti' },
  //   { name: 'ujavioti' },
  //   { name: 'remove toxins' },
  // ]

  valu: boolean = false;
  //   menu = [
  //  'Daily',
  //  'Weekly(2 Times)',
  //  'Weekly',
  //    'Monthly',
  //   ];

  timeSlot = [
    { name: '9:30' },
    { name: '10:30' },
    { name: '11:30' },
    { name: '12:30' },
    { name: '1:30' },
    { name: '3:30' },
    { name: '4:30' },
    { name: '5:30' },
    // "9:30","10:30","11:30","12:30","1:30","3:30","4:30","5:30","6:30",
  ];
  constructor(
    // srcImage = "image.jpg",
    // srcImageZoom = "image-zoom.jpg",
    private router: Router,
    private toastr: ToastrService,
    private adminService: AdminService,
    private http: HttpClient,
    private modalService: NgbModal,
    private activatedRoute: ActivatedRoute
  ) {}

  now = new Date();
  no = 1;

  ngOnInit(): void {
    // this.adminService.getTreatment()
    // .subscribe(response=>{
    //   if(response['status'] == 'success'){
    //     this.treatmentPlan=response['data']
    //     console.log(this.Treatment)
    //   }
    // })

    if (this.pid > 0) {
      // console.log("disease",this.Disease1);
      // console.log("diseaseold",this.oldD);
      this.vName = 'update';
      this.adminService.getId(this.pid).subscribe((response) => {
        if (response['status'] == 'success') {
          const users = response['data'];
          if (users) {
            this.user = users[0];
            this.Treatment = Array.from(this.user['Treatment'].split(','));

            // this.treatmentPlan.forEach((i)=>
            // // this.valu=i.name==this.user['Treatment'].split(",")
            //   this.Treatment.forEach((j)=>{
            //     this.valu=i.name == j
            //   })
            // )

            // console.log(this.Treatment)
            // this.userList = this.user['firstName']
            // if(JSON.stringify(arr) == JSON.stringify(this.Treatment)){
            //   this.valu=true
            // }else{
            //   this.valu=false
            // }
            this.Name = this.user['Name'];
            this.Address = this.user['Address'];
            this.Age = this.user['Age'];

            this.diseaseData = this.user['Disease'].split(',');
            this.Disease = this.diseaseData;
            console.log(this.diseaseData);

            //this.Disease.push(diseaseData.forEach(i=>))
            // this.Disease=this.Disease[0];
            // const dData=this.user['Disease'].split(',')
            // console.log(dData);
            // this.Disease=[dData.slice()]
            // console.log(this.Disease,"ewfdasc,");
            //  console.log(typeof(dData),"ewfdasc,");
            this.Treatment = this.user['Treatment'];
            this.Treatment_Plan = this.user['Treatment_Plan'];
            this.day = this.user['Day'];
            this.day1 = this.user['Day1'];
            this.time = this.user['Time'];
            this.time1 = this.user['Time1'];
            this.date = this.user['Date'];
            this.session = this.user['session'];
            this.review = this.user['review'];
            this.History = this.user['History'];
            this.Points = this.user['Points'];
            this.Phone = this.user['Phone'];
            this.startDate = this.user['startDate'];
            this.endDate = this.user['endDate'];
          }

          this.treatmentPlan.forEach((f) =>
            this.Treatment.includes(f.name) ? (f.a = true) : (f.a = false)
          );
          //  this.Treatment.forEach(element=>
          //   // this.treatmentPlan=this.treatmentPlan.filter((item)=>{
          //   //   item.a == true;
          //   //   return item.name = element
          //   // })
          //   this.treatmentPlan.forEach(i => element == i.name ?i.a = true:i.a=false)
          //   )
          this.Treatment = [];
          this.oldD = this.user['Disease'];
          // this.oldD = this.Disease.map(item => item)
          //this.Disease=this.oldD
          // console.log("before",this.Disease);
        }
      });
      //   this.Treatment=Array.from(
      //     this.user['Treatment'].split(",")
      // )

      this.treatmentPlan.forEach(
        (i) =>
          // this.valu=i.name==this.user['Treatment'].split(",")
          (this.valu = this.Treatment.includes(i.name))
        // this.Treatment.forEach((j)=>{
        //   this.valu=this.treatmentPlan.includes(j)
        // })
      );
    }
  }
  // selected(){
  //   this.isPresent=true;
  //   //this.rId = 1
  //   console.log(this.rId)
  // }
  //isVisible = -1; // if you want to show by default some input keep it 0 for first radio, 1 for second and so on. I have kept it -1 so no input is shown by default

  // onItemChange(item, i) {
  //    console.log(item,i);
  //    this.isVisible = i;
  //    this.index=i;
  // }
  onItemChange() {
    // console.log(item,i);
    // this.index=i;
  }
  onSignup() {
    if (this.pid > 0) {
      // if (this.Name.length == 0) {
      //   this.toastr.error("name is mandatory")
      // } else if (this.Address.length <= 12) {
      //   this.toastr.error("address is mandatory")
      // } else if (this.Disease.length == 0) {
      //   this.toastr.error("operation is mandatory")
      // } else if (this.Treatment.length == 0) {
      //   this.toastr.error("Treatment is mandatory")
      // }
      // //  else if (this.Treatment_Plan.length == 0) {
      // //   this.toastr.error("Treatment_Plan is mandatory")
      // // }
      //  else if (this.Treatment_Plan == "daily" && this.time.length == 0) {
      //   this.toastr.error("time is mandatory")
      // } else if (this.Treatment_Plan == "weekly" && this.day.length == 0) {
      //   this.toastr.error("day is mandatory")
      // } else if (this.Treatment_Plan == "weekly_2times" && this.day.length == 0 && this.day1.length == 0) {
      //   this.toastr.error("day1 and day is mandatory")
      // } else if (this.Treatment_Plan == "weekly_2times" && this.time.length == 0 && this.time1.length == 0) {
      //   this.toastr.error("time and time1 is mandatory")
      // } else if (this.Treatment_Plan == "monthly" && this.date.length == 0) {
      //   this.toastr.error("date is mandatory")
      // } else if (this.Treatment["name"] == "methi" && this.Points.length == 0) {
      //   this.toastr.error("points are mandatory")
      // } else if (this.History.length == 0) {
      //   this.toastr.error("History is mandatory")
      // } else if (this.startDate== null) {
      //   this.toastr.error("start Date is mandatory")
      // } else if (this.endDate == null) {
      //   this.toastr.error("end Date is mandatory")
      // }
      if (this.Name.length == 0) {
        this.toastr.error('name is mandatory');
      } else if (this.Address.length <= 12) {
        this.toastr.error('address is mandatory');
      } else if (this.Disease.length == 0) {
        this.toastr.error('Disease is mandatory');
      } else if (this.Treatment.length == 0) {
        this.toastr.error('Treatment is mandatory');
      } else if (this.Treatment_Plan.length == 0) {
        this.toastr.error('Treatment_Plan is mandatory');
      } else if (this.Treatment_Plan == 'daily' && this.time.length == 0) {
        this.toastr.error('time is mandatory');
      } else if (this.Treatment_Plan == 'weekly' && this.day.length == 0) {
        this.toastr.error('day is mandatory');
      } else if (
        this.Treatment_Plan == 'weekly_2times' &&
        this.day1.length == 0
      ) {
        this.toastr.error('day1 is mandatory');
      } else if (
        this.Treatment_Plan == 'weekly_2times' &&
        this.time.length == 0
      ) {
        this.toastr.error('time is mandatory');
      } else if (
        this.Treatment_Plan == 'weekly_2times' &&
        this.time1.length == 0
      ) {
        this.toastr.error(' time1 is mandatory');
      } else if (this.Treatment_Plan == 'monthly' && this.date.length == 0) {
        this.toastr.error('date is mandatory');
      } else if (this.Treatment['name'] == 'methi' && this.Points.length == 0) {
        this.toastr.error('points are mandatory');
      } else if (this.startDate == null) {
        this.toastr.error('start Date is mandatory');
      } else if (this.endDate == null) {
        this.toastr.error('end Date is mandatory');
      } else if (this.History.length == 0) {
        this.toastr.error('History is mandatory');
      } else {
        if (this.Treatment_Plan == 'daily') {
          this.day = '';
          this.time1 = '';
          this.day1 = '';
          this.date = '';
        }
        if (this.Treatment_Plan == 'monthly') {
          // this.day="";
          this.time1 = '';
          this.day1 = '';
        }
        if (
          this.Treatment.includes('talya') ||
          this.Treatment.includes('tup') ||
          this.Treatment.includes('remove toxins')
        ) {
          if (
            this.Treatment.includes('methi') ||
            this.Treatment.includes('magnet')
          ) {
          } else {
            this.Points = '';
          }
        }
        this.adminService
          .updatePatient(
            this.pid,
            this.Name,
            this.Address,
            this.Age,
            this.Disease,
            this.Treatment,
            this.Treatment_Plan,
            this.day,
            this.day1,
            this.time,
            this.time1,
            this.date,
            this.session,
            this.review,
            this.History,
            this.Points,
            this.Phone,
            this.startDate,
            this.endDate
          )
          .subscribe((response) => {
            if (response['status'] == 'success') {
              this.toastr.success('patient updated', '', { progressBar: true });
            }
          });
        // setTimeout(() => {
        //   window.location.reload()
        // }, 3000);
        this.router.navigate(['/patient-data']);
      }
    } else {
      if (this.Name.length == 0) {
        this.toastr.error('name is mandatory');
      } else if (this.Address.length <= 12) {
        this.toastr.error('address is mandatory');
      } else if (this.Disease.length == 0) {
        this.toastr.error('Disease is mandatory');
      } else if (this.Treatment.length == 0) {
        this.toastr.error('Treatment is mandatory');
      } else if (this.Treatment_Plan.length == 0) {
        this.toastr.error('Treatment_Plan is mandatory');
      } else if (this.Treatment_Plan == 'daily' && this.time.length == 0) {
        this.toastr.error('time is mandatory');
      } else if (
        this.Treatment_Plan == 'weekly_2times' &&
        this.day.length == 0
      ) {
        this.toastr.error(' day is mandatory');
      } else if (
        this.Treatment_Plan == 'weekly_2times' &&
        this.day1.length == 0
      ) {
        this.toastr.error('day1 is mandatory');
      } else if (
        this.Treatment_Plan == 'weekly_2times' &&
        this.time.length == 0
      ) {
        this.toastr.error('time is mandatory');
      } else if (
        this.Treatment_Plan == 'weekly_2times' &&
        this.time1.length == 0
      ) {
        this.toastr.error(' time1 is mandatory');
      } else if (this.Treatment_Plan == 'monthly' && this.date.length == 0) {
        this.toastr.error('date is mandatory');
      } else if (this.Treatment['name'] == 'methi' && this.Points.length == 0) {
        this.toastr.error('points are mandatory');
      } else if (this.startDate == null) {
        this.toastr.error('start Date is mandatory');
      } else if (this.endDate == null) {
        this.toastr.error('end Date is mandatory');
      } else if (this.History.length == 0) {
        this.toastr.error('History is mandatory');
      } else {
        this.adminService
          .signup(
            this.Name,
            this.Address,
            this.Age,
            this.Disease,
            this.Treatment,
            this.Treatment_Plan,
            this.day,
            this.day1,
            this.time,
            this.time1,
            this.date,
            this.session,
            this.review,
            this.History,
            this.Points,
            this.Phone,
            this.startDate,
            this.endDate
          )
          .subscribe((response) => {
            if (response['status'] == 'success') {
              this.toastr.success('patient added', '', { progressBar: true });
              console.log(
                this.Name,
                this.Address,
                this.Age,
                this.Disease,
                this.Treatment,
                this.Treatment_Plan,
                this.day,
                this.day1,
                this.time,
                this.time1,
                this.date,
                this.review,
                this.session
              );
            }
          });
        // setTimeout(() => {
        //   window.location.reload()
        // }, 3000);
        this.router.navigate(['/patient-data']);
      }
    }
  }

  addDisease(e: string) {
    // if(e && e!== 'other'){

    // }

    if (e == 'Other') {
      this.other = true;
    } else {
      if (this.pid) {
        // this.Disease = Array.from(
        //   this.user['Disease'].split(",")
        // )
        //   console.log("update",typeof(this.Disease),this.Disease);
        //   console.log("updateoldD",typeof(this.oldD),this.Disease);
        //   console.log(this.Disease1);
        //  // filterDiseaseArray(e);
        //  if(!this.Disease.includes(e))
        //   this.Disease.push(e)
        // if(!this.oldD.includes(e))
        // this.Disease.push(e)
        // this.Disease1 = this.Disease1.filter(m => m.name!= e);
        //this.Disease1=data
        // this.oldD=data

        // this.Disease.forEach(item=>this.currentDisease.push(item))
        // console.log(Array.isArray(this.Disease));
        this.currentDisease.push(this.Disease[0]);
        // const current = Array.from(this.Disease[0]);
        // console.log(typeof(current),current);
        // for(let i=1;i<this.Disease.length;i++){
        //   this.currentDisease[i]=this.Disease[i];

        // }
        // console.log(this.currentDisease);
        // this.Disease.map(function (item, index) {
        //   // console.log(item.includes(e));
        //   this.currentDisease.push(item)
        // });
        // console.log(this.currentDisease);
        // current.forEach(function (item, index) {
        //   // console.log(item.includes(e));
        //   if(!item.includes(e)){
        //     this.disease.push(e)
        //   }
        // });
        if (!this.diseaseData.includes(e)) {
          this.Disease.push(e);
          this.toastr.success(`disease added ${e}`)
        }
        // if(this.Disease.includes(e)){
        //   console.log("true");
        // }else{
        //   console.log("false");
        // }
        //  console.log(this.currentDisease);

        this.Disease = this.Disease.filter(
          (item, index) => this.Disease.indexOf(item) === index
        );
        console.log(this.Disease);
        this.diseaseData =this.Disease
      } else {
        console.log('before', this.Disease);
        // console.log("new",typeof(this.Disease),this.Disease);
        // console.log("newoldD",typeof(this.oldD),this.Disease);
        //filterDiseaseArray(e);
        //  this.treatmentPlan.forEach(f=> this.Treatment.includes(f.name)?f.a=true)
        //  this.Disease.forEach((f)=>{
        //   if(!this.Disease.includes(e)){
        //     this.Disease.push(e)
        //   }
        this.Disease.push(e); //  })

        // const data = this.Disease1.filter(
        //   (m)=>{
        //     console.log(m.name != e);
        //    return m.name.toLocaleLowerCase() != e.toLocaleLowerCase()
        //   }
        // );
        // this.Disease.forEach(
        //   (i)=>{

        //   }
        // )
        // this.Disease1=data
        this.Disease = this.Disease.filter(
          (item, index) => this.Disease.indexOf(item) === index
        );
        // this.currentDisease=this.Disease;

        //  new Set(this.Disease)
        //this.Disease1.filter((word) => word.name  != e);
        console.log('after', this.Disease);
      }
    }
    // console.log(this.Disease)
  }

  deleteDisease(e) {
    this.diseaseData = this.diseaseData.filter(
      (i) => {
        this.toastr.error(`disease removed ${e}`)
       return i !== e

      }
      
    );
    this.Disease = this.diseaseData;
  }

  addTreatment(e: any, item: string) {
    if (e.target.checked) {
      this.Treatment.push(item);
      // if(this.Treatment[0] === 'methi' || this.Treatment[0] === 'magnet' ){
      //   this.itemName=true
      // }
      this.Treatment.forEach((element) => {
        if (element == 'methi') {
          this.itemName = true;
        }
        if (element == 'magnet') {
          this.itemName = true;
        }
      });
    } else {
      this.Treatment = this.Treatment.filter((m) => m != item);
      if (this.treatmentPlan.length == 0) {
        this.itemName = false;
      }
      if (
        this.Treatment.includes('methi') ||
        this.Treatment.includes('magnet')
      ) {
        this.itemName = true;
      } else {
        this.itemName = false;
      }
      // this.Treatment=this.treatmentPlan
      // this.Treatment.forEach(element => {
      //   if(element !== 'methi' ){
      //     this.itemName=false
      //   }
      //   if(element !== 'magnet' ){
      //     this.itemName=false
      //   }

      // });
    }
  }
  open(content) {
    this.modalService
      .open(content, { ariaLabelledBy: 'modal-basic-title' })
      .result.then(
        (result) => {
          this.closeResult = `Closed with: ${result}`;
        },
        (reason) => {
          this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
        }
      );
  }

  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return `with: ${reason}`;
    }
  }
}

// function filterDiseaseArray(e: string) {
//   // console.log("before",this.Disease1);
//   this.Disease1.filter((word) => word.name != e);
//   //  console.log("after",this.Disease1);
// }
