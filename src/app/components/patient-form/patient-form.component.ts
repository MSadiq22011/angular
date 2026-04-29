import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Patient } from 'src/app/model/patient.model';
import { PatientService } from 'src/app/services/patient.service';

@Component({
  selector: 'app-patient-form',
  templateUrl: './patient-form.component.html',
  styleUrls: ['./patient-form.component.css']
})
export class PatientFormComponent implements OnInit
{
  constructor(private patService:PatientService,private route:ActivatedRoute,private navigator:Router,private fb:FormBuilder)
  {}

  patientForm:FormGroup;

  ngOnInit(): void 
  {
    this.patientForm=this.fb.group
    (
      {
        name:['',[Validators.required]],
        patientId:['',[Validators.required,Validators.pattern(/^PT[0-9]{3}$/)]],
        ward:['',[Validators.required]],
        age:[0,[Validators.required]],
        admissionDate:['',[Validators.required,this.ValidateDate]],
        condition:['',[Validators.required]],
        contactNumber:['',[Validators.required,Validators.pattern(/^[0-9]{10}$/)]],
      }
    )

    this.fetchId();
  }


  ValidateDate=(control:AbstractControl)=>
  {
    const selectedDate = new Date(control.value).setHours(0,0,0,0);
    const today= new Date().setHours(0,0,0,0);
    return (selectedDate<today)? null : {dateExceeds:true};
  }



  id:string;
  updateHit:boolean=false;
  newPatient:Patient;

  addPatient()
  {
    if(this.updateHit)//Means Update
    {
      this.newPatient=this.patientForm.value;
      this.patService.updatePatient(this.id,this.newPatient).subscribe
      ((data:Patient)=>
      {
        console.log(data);
        this.newPatient=data;
        this.fetchBack()
      }
      );
    }
    else
    {
      //NewPatient
      this.newPatient=this.patientForm.value;
      this.patService.addPatient(this.newPatient)
      .subscribe
      ((data:Patient)=>
        {
          console.log(data);
          this.fetchBack();
        }
      )
    }
  }

  fetchId()
  {
    this.route.params.
    subscribe
    (
      (params)=>
      {
        this.id=params['id'];
        console.log(this.id);
        if(this.id)
        {
          this.updateHit=true;
          this.patService.getPatientById(this.id)
          .subscribe
          (
            (data:Patient)=>
            {
              this.newPatient=data;
              this.patientForm.patchValue(this.newPatient);
            }
          )
        }
      }
    )
  }
  fetchBack()
  {this.navigator.navigate(['/patient-list']);}

}


