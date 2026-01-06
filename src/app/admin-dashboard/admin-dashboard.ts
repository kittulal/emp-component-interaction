import { Component } from '@angular/core';
import { AdminLogin } from "../admin-login/admin-login";

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [AdminLogin],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard {
  isUserLoggedIn: boolean = false;
}
