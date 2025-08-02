import { AbstractControl, ValidationErrors } from "@angular/forms";

export class NoSpaceBarValidator{
    
        static noSpace(control:AbstractControl ) :ValidationErrors | null{
            let val=control.value as string;
            if(!val){
                return null
            }

         if(val.includes(" ")){
            return{
                NoSpaceBar:'space is not allowed'
            }
        }else{

            return null
         } 
        }
    }
