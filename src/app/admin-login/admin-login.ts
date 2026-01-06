import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [],
  templateUrl: './admin-login.html',
  styleUrls: ['./admin-login.css'],
})
export class AdminLogin implements OnChanges{
  @Input() loginStatus: boolean = false;
  message: string = '';
  ngOnChanges(changes: SimpleChanges): void {
    console.log('AdminLogin component changes:', changes);
    const loginStatusChange = changes['loginStatus'];
    if (loginStatusChange && loginStatusChange.currentValue === true) {
      this.message = 'Admin, Login successful';
    }else {
      this.message = 'Admin, Logged out!';
    } 
  }

}
