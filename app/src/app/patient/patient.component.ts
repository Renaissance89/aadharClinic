import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from '../admin.service';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { NgForm } from '@angular/forms';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
// import { element } from 'protractor';

@Component({
  selector: 'app-patient',
  templateUrl: './patient.component.html',
  styleUrls: ['./patient.component.css'],
})
export class PatientComponent implements OnInit {
[x: string]: any;
persons=[]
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
  refferId:any;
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
  startDate: any;
  endDate: any;
  referrer:any;
  casePaperNO:any;

  itemName: boolean = false;
  // Treatment: string[];
  Treatment = new Array<string>();
  Disease = new Array<string>();
  oldD = '';
  currentDisease = new Array<String>();
  menu = [
    { name: 'Daily' },
    { name: 'Daily(2 Times)' },
    { name: 'Weekly(2 Times)' },
    { name: 'Weekly' },
    { name: 'Monthly' },
    { name: 'Other' },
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

  isTrue=false;

  // treatmentPlan=[]
  arr = new Array<string>();
  colorChanger:Boolean = false;s

  treatmentPlan = [
    { id:'opt1',name: 'methi', a: false },
    { id:'opt2',name: 'magnet', a: false },
    { id:'opt3',name: 'talya', a: false },
    { id:'opt4',name: 'tup', a: false },
    { id:'opt5',name: 'remove toxins', a: false },
    { id:'opt6',name: 'auricular', a: false },
    { id:'opt7',name: 'cupping therapy', a: false },
    { id:'opt8',name: 'massage', a: false },
    { id:'opt9',name: 'hypnosis', a: false },
    { id:'opt10',name: 'ring', a: false },
    { id:'opt11',name: 'foot massage pad', a: false },
    { id:'opt12',name: 'weight loss pad', a: false },
    { id:'opt13',name: 'back massage roller bed', a: false },
    { id:'opt14',name: 'kasya thali', a: false },
    { id:'opt15',name: 'magnet therapy', a: false },
    { id:'opt16',name: 'colour therapy', a: false },
  ];

  clinic:any='';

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
    { name: 'Leg' },
    { name: 'Hand' },
    { name: 'Frozen Shoulder' },
    { name: 'Other' },
    { name: 'General' },
  ];
  diseaseData;
  valu: boolean = false;
  //   menu = [
  //  'Daily',
  //  'Weekly(2 Times)',
  //  'Weekly',
  //    'Monthly',
  //   ];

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
  constructor(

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
    this.getAll()
    if (this.pid > 0) {
      this.vName = 'update';
      this.adminService.getId(this.pid).subscribe((response) => {
        if (response['status'] == 'success') {
          const users = response['data'];
          if (users) {
            this.user = users[0];
           // this.Treatment = Array.from(this.user['Treatment'].split(','));


            this.Name = this.user['Name'];
            this.Address = this.user['Address'];
            this.Age = this.user['Age'];

            this.diseaseData = this.user['Disease'].split(',');
            this.Disease = this.diseaseData;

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
            this.clinic = this.user['clinic'];
            this.casePaperNO = this.user['casePaperNo'];
            this.Treatment = this.user['Treatment'].split(",").map(s => s.trim());

          }

          this.treatmentPlan.forEach((f) =>
            this.Treatment.includes(f.name) ? (f.a = true) : (f.a = false)
          );

         // this.Treatment = [];
          this.oldD = this.user['Disease'];

        }
      });


      this.treatmentPlan.forEach(
        (i) =>
 
          (this.valu = this.Treatment.includes(i.name))

      );
    }
  }
 
  onItemChange() {

  }
  onSignup() {
    if (this.pid > 0) {
      if (this.Name.length == 0) {
        this.toastr.error('name is mandatory');
      } else if (this.Address.length <= 2) {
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
        this.Treatment_Plan == 'daily_2times' &&
        this.time1.length == 0
      ) {
        this.toastr.error('time1 is mandatory');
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
      }else if (this.startDate > this.endDate) {
        this.toastr.error("end date must be greater than start date ")
      }else if (this.clinic.length <2 ){
        this.toastr.error("please enter clinic name")
      }  else {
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
            this.endDate,
            this.clinic,
            this.casePaperNO
          )
          .subscribe((response) => {
            if (response['status'] == 'success') {
              this.toastr.success('patient updated', '', { progressBar: true });
            }
          });
        // setTimeout(() => {
        //   window.location.reload()
        // }, 3000);
        this.router.navigate(['/patient-data']).then(() => {
          window.location.reload();
        });
      }
    } else {
      if (this.Name.length == 0) {
        this.toastr.error('name is mandatory');
      } else if (this.Address.length <=2) {
        this.toastr.error('address is mandatory');
      } else if (this.Disease.length == 0) {
        this.toastr.error('Disease is mandatory');
      } else if (this.Treatment.length == 0) {
        this.toastr.error('Treatment is mandatory');
      } else if (this.Treatment_Plan.length == 0) {
        this.toastr.error('Treatment_Plan is mandatory');
      } else if ((this.Treatment_Plan == 'daily' ||this.Treatment_Plan == 'OneTimeOnly') && this.time.length == 0) {
        this.toastr.error('time is mandatory');
      } else if (
        this.Treatment_Plan == 'weekly_2times' &&
        this.day.length == 0
      ) {
        this.toastr.error(' day is mandatory');
      } else if (
        this.Treatment_Plan == 'daily_2times' &&
        this.time1.length == 0
      ) {
        this.toastr.error('time1 is mandatory');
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
      }else if (this.startDate > this.endDate) {
        this.toastr.error("end date must be greater than start date ")
      } else if (this.clinic.length <2 ){
        this.toastr.error("please enter clinic name")
      } else {
        if(this.referrer === undefined){
        this.refferId=0;
        }else{
       this.refferId= this.refferId=this.persons.filter(e=>e.name == this.referrer)[0].rId
        console.log("rid",this.refferId);
        }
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
            this.endDate,
            this.refferId,
            this.clinic,
            this.casePaperNO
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
        this.router.navigate(['/patient-data']).then(() => {
          window.location.reload();
        });
      }
    }
  }

  addDisease(event: any) {
    // if(e && e!== 'other'){

    // }

    if (event.target.value == 'Other') {
      this.other = true;
    } else {
      if (this.pid) {

        this.currentDisease.push(this.Disease[0]);

  
        if (!this.diseaseData.includes(event.target.value)) {
          this.Disease.push(event.target.value);
          this.toastr.success(`disease added ${event.target.value}`)
        }


        this.Disease = this.Disease.filter(
          (item, index) => this.Disease.indexOf(item) === index
        );
        console.log(this.Disease);
        this.diseaseData =this.Disease
      } else {

        this.Disease.push(event.target.value);

 
 
        this.Disease = this.Disease.filter(
          (item, index) => this.Disease.indexOf(item) === index
        );

        console.log('after', this.Disease);
      }
    }
 
  }

  addTreatmentPlan(event:any){
    if(this.Treatment_Plan == 'other'){
      this.otherTreatment_plan = true
    }

      if(this.pid>0){
        let daysToAdd=parseInt(event.target.value)
        const result = new Date(this.endDate);
        this.endDate=new Date(this.endDate)
        console.log(result,"before");
        this.endDate.setDate(result.getDate() + daysToAdd);
        this.endDate = this.formatDate(this.endDate)
        console.log(this.endDate);
      }else{
        this.Treatment_Plan=event.target.value
        let daysToAdd=parseInt(event.target.value)
        const result = new Date(this.startDate);
        this.endDate=new Date(this.startDate)
        console.log(result,"before");
        this.endDate.setDate(result.getDate() + daysToAdd);
       // this.endDate= this.endDate.toDateString()
       this.endDate = this.formatDate(this.endDate)
        console.log(this.endDate);
      }


  }

   formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
}

  deleteDisease(e) {
    this.diseaseData = this.diseaseData.filter(
      (i) => {
        this.toastr.error(`disease removed ${e.target.value}`)
       return i !== e.target.value

      }
      
    );
    this.Disease = this.diseaseData;
  }

  addTreatment(e: any, item: any) {
    if (e.target.checked) {
      this.Treatment.push(item.name);
      // const checkbox = event.target as HTMLInputElement;
      item.a = !item.a;
      
      this.Treatment.forEach((element) => {
        if (element == 'methi') {
          this.itemName = true;
        }
        if (element == 'magnet') {
          this.itemName = true;
        }
      });
    } else {
      this.Treatment = this.Treatment.filter((m) => m != item.name);
      item.a = !item.a;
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

  getAll() {
    this.adminService.getPersonsList()
    .subscribe((response)=>{
      if (response['status'] == 'success') {
        this.persons=response["data"]
        console.log(this.persons,"hi");
      }

    })
    
  }
}

