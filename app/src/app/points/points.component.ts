import { Component, OnInit } from '@angular/core';
import { AdminService } from '../admin.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { cl } from '@fullcalendar/core/internal-common';

@Component({
  selector: 'app-points',
  templateUrl: './points.component.html',
  styleUrls: ['./points.component.css']
})
export class PointsComponent implements OnInit {

partName: any;
parts: any=[];

isDisabled: any=false;
imageArray:any=[];
data:any=[];
name: any;
selectedFile: File;


constructor(private adminservice:AdminService,
  private router:Router,
        private activatedRoute : ActivatedRoute,
        private toastr: ToastrService) { }

  ngOnInit(): void {
    this.adminservice.getBodyPartData()
    .subscribe(response=>{
      if(response['status'] == 'success'){
        this.toastr.success("success")
        this.data=response['data']
        this.parts=this.data.map(x=>x.partName)
        
        console.log(this.imageArray);
        console.log(this.parts,"parts");
        // this.router.navigate(["/patient-data"])
      }
    })
  }

  onSelect(event: any) {
    this.selectedFile = <File>event.target.files[0]
    }

    onUploadImage(){
      console.log(this.selectedFile)
      let fd = new FormData()
      fd.append('image',this.selectedFile)
      this.adminservice
      .uploadBodyPartImage(this.name,fd)
      .subscribe(response=>{
        if(response['status'] == 'success'){
          this.toastr.success("image uploaded")
          // this.router.navigate(["/patient-data"])
          window.location.reload();
        }
        
      })
     }

     getPartName() {
      this.imageArray=this.data.filter(x=>x.partName==this.partName)
      }

      enableUpload() {
        
        if(confirm("do you  wnat to upload") == true){
          this.isDisabled=true
        }
        }

}
