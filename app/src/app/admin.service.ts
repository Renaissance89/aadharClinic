import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';
import { cl } from '@fullcalendar/core/internal-common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AdminService   implements OnInit{
  httpOptions: any;
  ngOnInit(): void {
     this.httpOptions = {
      headers: new HttpHeaders({
        token: localStorage['token']
      })
    }
  }

  url = 'http://localhost:3000/patient'

  url1 = 'http://localhost:3000/review'

  url2 = 'http://localhost:3000/attendance'

  url3 = 'http://localhost:3000/referrer'

  url4 = 'http://localhost:3000/bodyPart'

  url5 = 'http://localhost:3000/auricular'

  url6 = 'http://localhost:3000/booking'


  constructor(
    private httpClient: HttpClient,
    private router: Router) { }

     createBooking(formData: any): Observable<any> {

    const payload = this.mapFormDataToApi(formData);

    return this.httpClient.post<any>(this.url6+'/save', payload)
      .pipe(
        map(response => response.data)
      );
  }




  // =========================
  // GET ALL BOOKINGS
  // =========================
  getAllBookings(): Observable<any[]> {

    return this.httpClient.get<any>(`${this.url6}/`)
      .pipe(
        map(response => response.data)
      );
  }


  // =========================
  // GET BOOKING BY ID
  // =========================
  getBookingById(id: number): Observable<any> {

    return this.httpClient.get<any>(`${this.url6}/${id}`)
      .pipe(
        map(response => response.data)
      );
  }


  // =========================
  // UPDATE BOOKING
  // =========================
  updateBooking(id: number, formData: any): Observable<any> {

    const payload = this.mapFormDataToApi(formData);

    return this.httpClient.put<any>(`${this.url6}/booking/${id}`, payload)
      .pipe(
        map(response => response.data)
      );
  }

  updateBookingWithoutDate(id: number, data: any) {

  return this.httpClient.put(
    `${this.url6}/withoutDate/${id}`,
    data
  );

}


  // =========================
  // DELETE BOOKING
  // =========================
  deleteBooking(id: number): Observable<any> {

    return this.httpClient.delete<any>(`${this.url6}/${id}`)
      .pipe(
        map(response => response.data)
      );
  }

  getBookingsByDate(date: string) {

    return this.httpClient.post(
      `${this.url6}/get-bookings-by-date`,
      { bookingDate: date }
    );

  }


  // =========================
  // MAP ANGULAR DATA → API FORMAT
  // =========================
  private mapFormDataToApi(formData: any): any {

    return {
      name: formData.name,
      mobile: formData.mobile,
      timeSlot: formData.timeSlot,
      scheduleType: formData.scheduleType,
      otherDate: formData.otherDate || null,
      selectedDates: formData.selectedDates
    };

  }


  // =========================
  // OPTIONAL: MAP API → ANGULAR FORMAT
  // =========================
  mapApiToFormData(apiData: any): any {

    return {
      id: apiData.id,
      name: apiData.name,
      mobile: apiData.mobile,
      timeSlot: apiData.time_slot,
      scheduleType: apiData.schedule_type,
      otherDate: apiData.other_date,
      selectedDates: apiData.selectedDates
    };

  }

  
  
  login(email: string, password: string) {
    const body = {
      email: email,
      password: password
    }

    return this.httpClient.post(this.url + '/signin', body)
  }

  addAttendance(id,title,day,end,pId,rId){
    let matches = parseInt(title.replace(/[^0-9]/g, ""))
    let body
    if(Number.isNaN(matches)){
      body={
       id:id,
       title:title,
       day:day,
       amount:0,
       end:end
     }

   }else{
      body={
       id:id,
       title:title,
       day:day,
       amount:title,
       end:end,
       rId:rId
     }
   }
    console.log(this.url2+"/add/"+pId);
    return this.httpClient.post(this.url2+"/add/"+pId,body)
  }

  payment(id,title,day,end,pId){
    let matches = parseInt(title.replace(/[^0-9]/g, ""))
    let body
    if(Number.isNaN(matches)){
       body={
        id:id,
        title:title,
        day:day,
        amount:0,
        end:end
      }

    }else{
       body={
        id:id,
        title:title,
        day:day,
        amount:title,
        end:end
      }
    }

    console.log(this.url2+"/add/"+pId);
    return this.httpClient.post(this.url2+"/add/"+pId,body)
  }

  dayIncome(day){
    // const body={
    //   day:day
    // }
    return this.httpClient.get(this.url2+"/dayIncome/"+day)
  }
  monthIncome(month){
    // const body={
    //   day:day
    // }
    return this.httpClient.get(this.url2+"/monthIncome/"+month)
  }

  getMonthlyPatientsList(month){
  
    return this.httpClient.get(this.url+"/monthlyPatientCount/"+month)
}

  getDailyPatientsList(date){
  
    return this.httpClient.get(this.url+"/dailyPatientCount/"+date)
}
  monthIncomeReferrer(month,rId){
    // const body={
    //   day:day
    // }
    console.log(this.url3+"/monthIncomeReferrer/"+month+"/"+rId);
    return this.httpClient.get(this.url3+"/monthIncomeReferrer/"+month+"/"+rId)
  }

  updateEndDate(pId,end){
    const body={
      end:end
    }
    console.log(this.url2+"/add/"+pId);
    return this.httpClient.put(this.url+"/endDate/"+pId,body)

  }

  
  updateAmount(id,amount){
    const body={
      amount:amount
    }
    return this.httpClient.put(this.url3 + `/updateAmount/${id}`,body)
  }

  updateReferrer(id,name,percentage){
    const body={
      name:name,
      percentage:percentage
    }
    return this.httpClient.put(this.url3 + `/updateReferral/${id}`,body)
  }

  updateReferrerPercentage(id,percentage){
    const body={
      name:percentage
    }
    return this.httpClient.put(this.url3 + `/updatePercentageAmount/${id}`,body)
  }

  getAtttendance(pId){
    console.log(this.url2+"/all/"+pId);
    return this.httpClient.get(this.url2+"/all/"+pId)
  }

  deleteAttendance(id){
    return this.httpClient.delete(this.url2+"/deleteAttendance/"+id)
  }

  signup(Name: string, Address: string, Age: Number, Disease: string[], Treatment: string[], Treatment_Plan: string, day: string, day1: string, time: string, time1: string, date: string, session: string, review: string, History: string, points: string, Phone: number, startDate: Date, endDate: Date, rId, clinic: String, casePaperNO: any) {
    const body = {
      Name:Name,
      Address:Address,
      Age:Age,
      Disease:Disease,
      Treatment:Treatment,
      Treatment_Plan:Treatment_Plan,
      day:day,
      day1:day1,
      time:time,
      time1:time1,
      date:date,
      session:session,
      review:review,
      History:History,
      Points:points,
      Phone:Phone,
      startDate:startDate,
      endDate:endDate,
      rId:rId,
      clinic:clinic,
      casePaperNO:casePaperNO
    }

    return this.httpClient.post(this.url + "/signup", body, this.httpOptions)
  }

  referrerSignup(Name: string,percentage) {
   const body = {
     Name:Name,
     percentage:percentage
   }

   return this.httpClient.post(this.url3 + "/add", body,this.httpOptions)
 }

 getPersonsList() {

  return this.httpClient.get(this.url3 + "/all",this.httpOptions)
}



getPatientList(rId) {

  return this.httpClient.get(this.url3 + "/patientName/"+rId,this.httpOptions)
}
getPatientListMonth(month,rId){
  // const body={
  //   day:day
  // }
  console.log(this.url3+"/monthPatientReferrer/"+month+"/"+rId);
  return this.httpClient.get(this.url3+"/monthPatientReferrer/"+month+"/"+rId)
}
 getReview(id){
  return this.httpClient.get(this.url1+"/before/"+id,this.httpOptions)
 }

  getData() {
    console.log(this.httpOptions);
    return this.httpClient.get(this.url + "/patientData",this.httpOptions)
  }

    getDataLimited() {
    return this.httpClient.get(this.url + "/patientDataLimited",this.httpOptions)
  }
  getDateFilter(startDate,endDate) {
    return this.httpClient.get(this.url + "/patientData/"+startDate+"/"+endDate,this.httpOptions)
  }
  getName(Name: string) {
    // const body ={
    //   Name:Name
    // }
    console.log(this.url + "/name")
    return this.httpClient.get(this.url + "/name"+Name,this.httpOptions)

  }

  getId(id: number) {

    console.log(this.url + "/"+id)
    return this.httpClient.get(this.url1+"/"+id,this.httpOptions)

  }

  
  
  getCount(){
    return this.httpClient.get(this.url+'/count')
  }
  getTreatment(){
    return this.httpClient.get(this.url+'/Treatment',this.httpOptions)
  }

  uploadBeforeVideo(id,file){
    // const httpOptions = {
    //   headers: new HttpHeaders({
    //     token: sessionStorage['token']
    //   })
    // };

    // const body = new FormData()
    // body.append('rBefore', file)

    return this.httpClient.post(this.url1 + `/rBefore/${id}`, file, this.httpOptions)

  }

  uploadAfterVideo(id,file){
    // const httpOptions = {
    //   headers: new HttpHeaders({
    //     token: sessionStorage['token']
    //   })
    // };

    // const body = new FormData()
    // body.append('after', file)

    return this.httpClient.post(this.url1 + `/after/${id}`, file, this.httpOptions)

  }
  uploadImage(id,file){
    // const httpOptions = {
    //   headers: new HttpHeaders({
    //     token: sessionStorage['token']
    //   })
    // };

    // const body = new FormData()
    // body.append('after', file)

    return this.httpClient.post(this.url + `/image/${id}`, file, this.httpOptions)

  }

  // getReview(){
  //   const httpOptions={
  //     headers:new HttpHeaders({
  //       token:sessionStorage['token']
  //     })
  //   }
  //   return this.httpClient.get()
  // }

  // canActivate() {
  //   if (sessionStorage['token']) {
  //     return true
  //   }
  //   this.router.navigate(['/login'])
  //   return false 
  // }

  // getData(){
  //   return this.httpClient.get
  //   ('https://jsonplaceholder.typicode.com/todos');
  // }

  deleteReview(id,name){
    return this.httpClient.post(this.url1 + `/delete-review/${id}/${name}`, this.httpOptions)
  }

  deleteImage(id){
    return this.httpClient.post(this.url+ `/deleteImage/${id}`, this.httpOptions)
  }

  deletePatient(id){
    return this.httpClient.delete(this.url + `/delete/${id}`, this.httpOptions)
  }

  deleteReferral(id){
    return this.httpClient.delete(this.url3 + `/deleteReferral/${id}`, this.httpOptions)
  }

  getPercentage(rId){
    // console.log(this.url2+"/all/"+pId);
    return this.httpClient.get(this.url3+`/percentage/${rId}`)
  }


  updatePatient(id, Name: string, Address: string, Age: Number, Disease: string[], Treatment: string[], Treatment_Plan: string, day: string, day1: string, time: string, time1: string, date: string, session: string, review: string, History: string, Points: string, Phone: number, startDate: Date, endDate: Date, clinic: String, casePaperNO: any){
      const body = {
        Name:Name,
        Address:Address,
        Age:Age,
        Disease:Disease,
        Treatment:Treatment,
        Treatment_Plan:Treatment_Plan,
        day:day,
        day1:day1,
        time:time,
        time1:time1,
        date:date,
        session:session,
        review:review,
        History:History,
        Points:Points,
        Phone:Phone,
        startDate:startDate,
        endDate:endDate,
        clinic:clinic,
        casePaperNO:casePaperNO
      }
      console.log(body)
      return this.httpClient.put(this.url + `/update-patient/${id}`,body, this.httpOptions)
  }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    if (localStorage['token']) {
      return true
    }
    else
    this.router.navigate(['/home'])
    return false 
  }

  uploadBodyPartImage(imageName,file){

    return this.httpClient.post(this.url4 + `/image/${imageName}`, file, this.httpOptions)

  }

  uploadAuricularPartImage(imageName,file){

    return this.httpClient.post(this.url5 + `/image/${imageName}`, file, this.httpOptions)

  }

  getBodyPartData(){
    return this.httpClient.get(this.url4+`/bodyPartsData`)
  }

  getAuricularData(){
    return this.httpClient.get(this.url5+`/bodyPartsData`)
  }

}
