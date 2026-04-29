import { Pipe, PipeTransform } from '@angular/core';
import { Patient } from '../model/patient.model';

@Pipe({
  name: 'sort'
})
export class SortPipe implements PipeTransform {

  transform(value:Patient[],key:string,sortOrder:'asc'|'desc'):Patient[] 
  {
    if(!value || !key || !sortOrder || key=='All')
    {
      return value;
    }

    else if(key==='age')
    {
      if(sortOrder==='asc')
      {return [...value].sort((a,b)=>{return a[key]-b[key]})}
      else if(sortOrder==='desc')
      {return [...value].sort((a,b)=>{return b[key]-a[key]})}
    }

    else if(sortOrder==='asc')
    {return [...value].sort((a,b)=>{return (a[key] as string).localeCompare(b[key] as string)})}

    else if(sortOrder==='desc')
    {return [...value].sort((a,b)=>{return (b[key] as string).localeCompare(a[key] as string)})}

    else
    {return value;}
  }

}
