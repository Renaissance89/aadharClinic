import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from '../admin.service';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { cl } from '@fullcalendar/core/internal-common';

@Component({
  selector: 'app-referral',
  templateUrl: './referral.component.html',
  styleUrls: ['./referral.component.css'],
})
export class ReferralComponent implements OnInit {
  name: string;
  id1;
  percentage;
  persons: any = [];
  referrer: any;
  referrerName: any;
  p:number=1;

  month: any;
  monthIncome: number = 0;
  patientList = [];
  patientListMonth = [];

  constructor(
    private router: Router,
    private toastr: ToastrService,
    private adminService: AdminService,
    private http: HttpClient,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.id1 = this.activatedRoute.snapshot.queryParams['id'];
    if (this.id1 > 0) {
      this.adminService.getPersonsList().subscribe((response) => {
        if (response['status'] == 'success') {
          this.toastr.success('list fetched', '', { progressBar: true });
          this.persons = response['data'];
          this.name = this.persons
            .filter((e) => e.rId == this.id1)
            .map((e) => e.name)[0];
          this.percentage = this.persons
            .filter((e) => e.rId == this.id1)
            .map((e) => e.percentage)[0];
        }
      });
    } else {
      this.getAll();
    }

    //this.persons
  }

  onSignup() {
    if (this.id1 > 0) {
      if (this.name.length == 0) {
        this.toastr.error('name is mandatory');
      } else if (this.percentage.length == 0) {
        this.toastr.error('percentage is mandatory');
      } else {
        this.adminService
          .updateReferrer(this.id1, this.name, this.percentage)
          .subscribe((response) => {
            if (response['status'] == 'success') {
              this.toastr.warning('person updated', '', { progressBar: true });
            }
          });
        window.location.reload();
      }
    } else {
      if (this.name.length == 0) {
        this.toastr.error('name is mandatory');
      } else if (this.percentage.length == 0) {
        this.toastr.error('percentage is mandatory');
      } else {
        this.adminService
          .referrerSignup(this.name, this.percentage)
          .subscribe((response) => {
            if (response['status'] == 'success') {
              this.toastr.success('person added', '', { progressBar: true });
            }
          });
        window.location.reload();
      }
    }
  }

  getAll() {
    this.adminService.getPersonsList().subscribe((response) => {
      if (response['status'] == 'success') {
        this.toastr.success('list fetched', '', { progressBar: true });
        this.persons = response['data'];
        console.log(this.persons);
      }
    });
  }

  onEdit(person) {
    this.router.navigate(['/referral'], { queryParams: { id: person['rId'] } });
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  }

  onDelete(person) {
    this.adminService.deleteReferral(person['rId']).subscribe((response) => {
      if (response['status'] == 'success') {
        this.getAll();
      }
      // else{
      //   this.toastr.error(response['error'])
      // }
    });
  }

  getMonthlyIncome() {
    console.log(this.month);
    let id = this.persons
      .filter((x) => x.name == this.referrer)
      .map((x) => x.rId);
    this.adminService
      .monthIncomeReferrer(this.month, id[0])
      .subscribe((response) => {
        this.monthIncome = response['data'][0]['count'];
        if (this.monthIncome == null) this.monthIncome = 0;
      });
      // let id = this.persons
      // .filter((x) => x.name == this.referrer)
      // .map((x) => x.rId);
    if (id.length == 0) {
      this.toastr.error('plese select referrer name');
    } else {
      this.adminService.getPatientListMonth(this.month,id[0]).subscribe((response) => {
        this.patientListMonth = response['data'];
        console.log(this.patientListMonth);
      });
    }
  }

  getPatientName() {
    let id = this.persons
      .filter((x) => x.name == this.referrerName)
      .map((x) => x.rId);
    if (id.length == 0) {
      this.toastr.error('plese select referrer name');
    } else {
      this.adminService.getPatientList(id[0]).subscribe((response) => {
        this.patientList = response['data'];
        // console.log(this.patientList);
      });
    }
  }
}
