import { Component } from '@angular/core';
import { FormBuilder, Validators, AbstractControl,ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';


@Component({
  selector: 'app-demo-qn',
  templateUrl: './demo-qn.component.html',
  styleUrls: ['./demo-qn.component.css']
})
export class DemoQNComponent {


  constructor(private fb: FormBuilder, private http: HttpClient) {}

  gmailValidator(control: AbstractControl) {
    const value = control.value;
    if (value && !value.endsWith('@gmail.com')) {
      return { gmailInvalid: true };
    }
    return null;
  }

  passwordValidator(control: AbstractControl) {
    const value = control.value;
    const hasNumber = /\d/.test(value);
    if (value && !hasNumber) {
      return { noNumber: true };
    }
    return null;
  }

  signupForm = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, this.gmailValidator]],
    password: ['', [Validators.required, this.passwordValidator]],
    isAbove16: [false, Validators.requiredTrue],
    agreeTerms: [false, Validators.requiredTrue]
  });

  
  onSubmit() {
    if (this.signupForm.valid) {
      console.log('Form Data:', this.signupForm.value);

      this.http.post('https://api.test.com/signup', this.signupForm.value)
        .subscribe({
          next: (res) => {
            console.log('Signup Success', res);
          },
          error: (err) => {
            console.error('Signup Failed', err);
          }
        });
    }
  }
}

