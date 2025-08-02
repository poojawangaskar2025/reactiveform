import { AbstractControl, ValidationErrors } from "@angular/forms";

export class EmpIdVAlidator{
    static isEmpIdValid(control:AbstractControl) : null|ValidationErrors {
    let val=control.value as string;
    if(!val){
        return null
    }
    let regExp=/^[A-Z]\d{3}$/
    let isvalid =regExp.test(val)
    

    if(isvalid){
        return null
    }else{
        return{
            invalidEmpId : 'Emp Id must start with one cap alphabet and with 3 number'
        }
    }
    }
}