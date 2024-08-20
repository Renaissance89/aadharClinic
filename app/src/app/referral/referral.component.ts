import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from '../admin.service';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-referral',
  templateUrl: './referral.component.html',
  styleUrls: ['./referral.component.css']
})
export class ReferralComponent implements OnInit {

  name:string;
  id1;
  persons:any=[];

  constructor(    private router: Router,
    private toastr: ToastrService,
    private adminService: AdminService,
    private http: HttpClient,
    private activatedRoute: ActivatedRoute) { }

  ngOnInit(): void {
    this.getAll()
  }

  onSignup() {
    if (this.name.length == 0) {
      this.toastr.error('name is mandatory');
    }else{
      this.adminService.referrerSignup(this.name)
      .subscribe((response) => {
        if (response['status'] == 'success') {
          this.toastr.success('person added', '', { progressBar: true });
        }
      });
    }
  window.location.reload()
  }

  getAll() {
    this.adminService.getPersonsList()
    .subscribe((response)=>{
      if (response['status'] == 'success') {
        this.toastr.success('list fetched', '', { progressBar: true });
        this.persons=response["data"]
        console.log(this.persons);
      }

    })
    
  }

  onEdit(person) {
    this.router.navigate(['/referral'], {queryParams: {id: person['rId']}})
  }

  onDelete(person){
    this.adminService
    .deleteReferral(person['rId'])
    .subscribe(response =>{
      if(response['status'] == 'success'){
        this.getAll()
      }
      // else{
      //   this.toastr.error(response['error'])
      // }
    })

  }

}
