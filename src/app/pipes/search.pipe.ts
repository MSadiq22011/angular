import { Pipe, PipeTransform } from '@angular/core';
import { Patient } from '../model/patient.model';

@Pipe({
  name: 'search'
})
export class SearchPipe implements PipeTransform {

  transform(value:Patient[],searchTerm:string): Patient[] 
  {
    if(!value || !searchTerm || searchTerm==='')
    {return value;}

    const term=searchTerm.toLowerCase();

    return value.filter
    ( 
      (patient)=>
      {
        return(patient.name.toLowerCase().includes(term) ||patient.patientId.toLowerCase().includes(term))
      }
    )
  }
}
