export class Patient {
}

export interface Patient
{
    id?:number;
    name:string;
    patientId:string;
    ward:string;
    age:number;
    admissionDate:string;
    condition: 'Critical' | 'Stable' | 'Recovering';
    contactNumber:string;
}