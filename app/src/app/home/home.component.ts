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
  month:any;
  todaysIncome: number=0;
  monthIncome:number=0;
  constructor(private router: Router, private adminService: AdminService) {}
  ngOnInit(): void {
    // this.adminService.getCount()
    //   .subscribe(response=>{
    //     if(response['status'] == 'success'){
    //       this.count=response['data'][0]['count']
    //     }
    //   })
    this.getCount()
    // this.getIncome()
   // this.getMonthlyIncome()    
  }
  getCount(){
    this.adminService.getCount().subscribe((response) => {
      console.log(response['data']);
      this.count = response['data']['count'];
      localStorage['token'] = response['data']['token'];
      // console.log(response['data']['count'])
    });
  }

  getIncome(){
    let currentDate = new Date().toJSON().slice(0, 10);
    console.log(currentDate); // "2022-06-17"
    

    this.adminService.dayIncome(currentDate).subscribe((response) => {
      this.todaysIncome = response['data'][0]['count'];
    });
  }

  getMonthlyIncome(){
    console.log(this.month);
    this.adminService.monthIncome(this.month).subscribe((response) => {
      this.monthIncome = response['data'][0]['count'];
      if(this.monthIncome == null)
        this.monthIncome=0
    });
  }
}
