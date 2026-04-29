import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Patient } from 'src/app/model/patient.model';
import { PatientService } from 'src/app/services/patient.service';

@Component({
  selector: 'app-patient-list',
  templateUrl: './patient-list.component.html',
  styleUrls: ['./patient-list.component.css']
})
export class PatientListComponent implements OnInit
{

  constructor(private patService:PatientService,private route:ActivatedRoute,private navigator:Router)
  {}

  id:any='0';
  patient:Patient;

  patients:Patient[];

  selectedWard:string='All';

  searchTerm:string='';

  sortField:string='name'

  sortOrder: 'asc' | 'desc' = 'asc';

  ngOnInit(): void 
  {this.getPatients();}

  getPatients()
  {this.patService.getPatients().subscribe((data:Patient[])=>{this.patients=data;console.log(data);})}

  deletePatient(id:any)
  {
    this.patService.deletePatient(id).
    subscribe
    (
      ()=>
      {
        this.getPatients();
      }
    )
  }

  toggleSort(field:string)
  {this.sortField=field;}

  editForm(id:any)
  {this.navigator.navigate(['/patient-form',id])}

  addPatient()
  {this.navigator.navigate(['/patient-form'])}

  goView(id:any)
  {this.navigator.navigate(['/patient-detail',id])}
}
