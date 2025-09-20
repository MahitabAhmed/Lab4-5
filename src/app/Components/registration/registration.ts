import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { passwordValidator } from '../../Validators/passwordValidate';

@Component({
  selector: 'app-registration',
  imports: [ReactiveFormsModule],
  templateUrl: './registration.html',
  styleUrl: './registration.css',
})
export class Registration {
  registerForm!: FormGroup;
  constructor() {
    this.registerForm = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(5)]),
      email: new FormControl('', [
        Validators.required,
        Validators.email,
        Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$'),
      ]),
      mobile: new FormControl('', [
        Validators.required, 
        Validators.pattern('^01[0-2,5]\\d{8}$')
     ]),

      password: new FormControl('', [Validators.required, Validators.minLength(6)]),
      confirmPassword: new FormControl('', [
        Validators.required,
        Validators.minLength(6),
      ]),
    }, 
    { validators: passwordValidator });
  }
  
    values : any = {};
    valuesSubmitted = false;
  onSubmit() {
    this.values = {...this.registerForm.value};
    this.valuesSubmitted = true;
    console.log(this.values);
    this.registerForm.reset();
  }
}
