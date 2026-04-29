import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Patient } from 'src/app/model/patient.model';
import { PatientService } from 'src/app/services/patient.service';

@Component({
  selector: 'app-patient-detail',
  templateUrl: './patient-detail.component.html',
  styleUrls: ['./patient-detail.component.css']
})
export class PatientDetailComponent implements OnInit
{
  constructor(private patService:PatientService,private route:ActivatedRoute,private navigator:Router)
  {}

  pateint:Patient|null;
  id:any;

  ngOnInit(): void 
  {
    this.fetchPateint();
  }

  fetchPateint()
  {
    this.route.params.subscribe
    (
      (params)=>
      {
        this.id=params['id'];
        if(this.id)
        {
          this.patService.getPatientById(this.id).subscribe
          (
            (data:Patient)=>
            {
              this.pateint=data;
              console.log("Data Fetched");
              
            }
          )
        }
        else{console.log("Not Found");}
      }
    )

  }

  goBack()
  {this.navigator.navigate(['/patient-list'])}



}
