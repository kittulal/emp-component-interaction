import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmpLogin } from '../emp-login/emp-login';  
@Component({
  selector: 'app-emp-dashboard',
  standalone: true,
  imports: [EmpLogin, CommonModule],
  templateUrl: './emp-dashboard.html',
  styleUrls: ['./emp-dashboard.css'],
})
export class EmpDashboard {
isUserLoggedIn = false;
}
