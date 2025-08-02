import { Component, OnInit, ɵgetUnknownPropertyStrictMode } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { CustomRegex } from './shared/const/validatorspattern';
import { NoSpaceBarValidator } from './shared/validators/nospace validator';
import { EmpIdVAlidator } from './shared/validators/empidvalidators';
import { COUNTRIES_META_DATA } from './shared/const/countresData';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'reactiveForm';
  signUpForm !: FormGroup;
  gendersArr:string[]=["Female","Male","Others"];
  countryArr = COUNTRIES_META_DATA
  constructor(){

  }

  ngOnInit():void{
    this.signUpForm=new FormGroup({
      userName : new FormControl(null,
        [
        Validators.required ,
        Validators.pattern(CustomRegex.username),
      Validators.minLength(5),
      Validators.maxLength(8),
      NoSpaceBarValidator.noSpace

      
      
      ]),
        email: new FormControl(null,
          [
            Validators.required, 
            Validators.pattern(CustomRegex.email)
          ]),
        empId: new FormControl(null,
          [
            Validators.required,
            EmpIdVAlidator.isEmpIdValid,
            
          ]),
         gender: new FormControl(null) ,
         skills : new FormArray([
          new FormControl(null,[Validators.required]),

         // new FormControl("Angular",[Validators.required])      
          ]),
          CurrentAddress: new FormGroup({
            country:new FormControl("india",[Validators.required]),
            state:new FormControl(null,[Validators.required]),
            city:new FormControl(null,[Validators.required]),
            zipcode:new FormControl(null,[Validators.required]),

          }),
            permanentAddress: new FormGroup({
            country:new FormControl(null,[Validators.required]),
            state:new FormControl(null,[Validators.required]),
            city:new FormControl(null,[Validators.required]),
            zipcode:new FormControl(null,[Validators.required]),

          }),

    })
  
    //console.log(this.signUpForm);
  // console.log(this.signUpForm.value)

  }
  onSignUp(){
    console.log(this.signUpForm)
  }
  get f(){
    return this.signUpForm.controls
  }



  public get userName(){
    return this.signUpForm.get('userName') as FormControl
  }


get skillsArr(){
  return this.f['skills'] as FormArray
}

removeSkill(index:number){
  this.skillsArr.removeAt(index);
}
addskill(){
  if (this.skillsArr.valid && this.skillsArr.length){
  let fcontrol=new FormControl(null,[Validators.required]);
  this.skillsArr.push(fcontrol)
}
}


}
