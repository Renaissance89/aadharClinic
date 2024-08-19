import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminService } from '../admin.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit {
  count: any;
  no: number;
  todaysIncome: number=0;
  constructor(private router: Router, private adminService: AdminService) {}
  ngOnInit(): void {
    // this.adminService.getCount()
    //   .subscribe(response=>{
    //     if(response['status'] == 'success'){
    //       this.count=response['data'][0]['count']
    //     }
    //   })
    let currentDate = new Date().toJSON().slice(0, 10);
    console.log(currentDate); // "2022-06-17"
    this.adminService.getCount().subscribe((response) => {
      console.log(response['data']);
      this.count = response['data']['count'];
      localStorage['token'] = response['data']['token'];
      // console.log(response['data']['count'])
    });

    this.adminService.dayIncome(currentDate).subscribe((response) => {
      this.todaysIncome = response['data'][0]['count'];
    });
  }
}
