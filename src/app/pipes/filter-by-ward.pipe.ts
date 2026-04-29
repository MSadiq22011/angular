import { Pipe, PipeTransform } from '@angular/core';
import { Patient } from '../model/patient.model';

@Pipe({
  name: 'filterByWard'
})
export class FilterByWardPipe implements PipeTransform {

  transform(value:Patient[],filter:string):Patient[] 
  {
    if(!value || !filter || filter==='All')
    {return value;}

    return value.filter((alex)=>alex.ward===filter);
  }

}
