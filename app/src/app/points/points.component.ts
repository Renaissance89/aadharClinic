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
auricularName;any;
parts: any=[];
auricular:any=[];

isDisabled: any=false;
imageArray:any=[];
imageArrayAuricular:any=[];
data:any=[];
auricularData:any=[];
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

    this.adminservice.getAuricularData()
    .subscribe(response=>{
      if(response['status'] == 'success'){
        this.toastr.success("success")
        this.auricularData=response['data']
        this.auricular=this.auricularData.map(x=>x.name)
        
        console.log(this.imageArray);
        console.log(this.auricular,"parts");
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
      .uploadAuricularPartImage(this.name,fd)
      .subscribe(response=>{
        if(response['status'] == 'success'){
          this.toastr.success("image uploaded")
          console.log(fd)
          // this.router.navigate(["/patient-data"])
          window.location.reload();
        }
        
      })
     }

     getPartName() {
      this.imageArray=this.data.filter(x=>x.partName==this.partName)
      }

      getAuricularName() {
        this.imageArrayAuricular=this.auricularData.filter(x=>x.name==this.auricularName)
        }

      enableUpload() {
        
        if(confirm("do you  wnat to upload") == true){
          this.isDisabled=true
        }
        }

}
