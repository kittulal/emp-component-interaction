import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-emp-login',
  standalone: true,
  templateUrl: './emp-login.html',
  styleUrls: ['./emp-login.css'],
})
export class EmpLogin {
  private _loginStatus = false;
  message = '';

  @Input()
  set loginStatus(value: boolean) {
    this._loginStatus = value;
    if(this._loginStatus) {
      this.message = 'Employee is logged in.';
    } else {
      this.message = 'Employee is logged out.';
    }
  }
  get loginStatus(): boolean {
    return this._loginStatus;
  } 
}
