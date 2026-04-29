import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Patient } from '../model/patient.model';

@Injectable({
  providedIn: 'root'
})
export class PatientService
{
  private apiUrl='https://8080-aacaacafdd348454023dcdbfbcccbctwo.premiumproject.examly.io/patients';

  constructor(private http:HttpClient)
  { }

  getPatients():Observable<Patient[]>
  {return this.http.get<Patient[]>(this.apiUrl);}

  addPatient(patient:Patient)
  {return this.http.post<Patient>(this.apiUrl,patient);}

  deletePatient(id:any):Observable<void>
  {return this.http.delete<void>(`${this.apiUrl}/${id}`);}


  getPatientById(id:any):Observable<Patient>
  {return this.http.get<Patient>(`${this.apiUrl}/${id}`);}


  updatePatient(id:any,patient:Patient):Observable<Patient>
  {return this.http.put<Patient>(`${this.apiUrl}/${id}`,patient);}
  
}
