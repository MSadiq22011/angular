import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Patient } from 'src/app/model/patient.model';
import { PatientService } from 'src/app/services/patient.service';

@Component({
  selector: 'app-patient-dashboard',
  templateUrl: './patient-dashboard.component.html',
  styleUrls: ['./patient-dashboard.component.css']
})
export class PatientDashboardComponent implements OnInit
{
  constructor(private patService:PatientService,private navigator:Router)
  {}

  patients:Patient[]=[];

  ngOnInit(): void {
    this.patService.getPatients().subscribe
    (
    (data:Patient[])=>
    {
      this.patients=data;
      console.log("Successfulyy Retrieved Data");
      this.getStats();
    }
    )

    this.getStats();
  }

  totalPatient:number=0;
  criticalCount:number=0;
  stableCount:number=0;
  recoveringCount:number=0;
  averageAge:number=0;

  getStats()
  {
    this.totalPatient=this.patients.length;

    this.criticalCount=this.patients.filter((pateint)=>{return pateint.condition==='Critical'}).length;

    this.stableCount=this.patients.filter((pateint)=>{return pateint.condition==='Stable'}).length;

    this.recoveringCount=this.patients.filter((pateint)=>{return  pateint.condition==='Recovering'}).length;

    const total_average=this.patients.reduce((sum,patient)=>sum+=patient.age,0);

    this.averageAge=total_average/this.totalPatient;

  }

  goBack()
  {this.navigator.navigate(['/patient-list'])}

}
