import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PatientListComponent } from './components/patient-list/patient-list.component';
import { PatientFormComponent } from './components/patient-form/patient-form.component';
import { PatientDetailComponent } from './components/patient-detail/patient-detail.component';
import { PatientDashboardComponent } from './components/patient-dashboard/patient-dashboard.component';

const routes: Routes = 
[
  {path:'patient-list', component:PatientListComponent},
  {path:'',component:PatientListComponent},
  {path:'patient-form', component:PatientFormComponent},
  {path:'patient-form/:id', component:PatientFormComponent},
  {path:'patient-detail/:id',component:PatientDetailComponent},
  {path:'patient-dashboard',component:PatientDashboardComponent}

  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
