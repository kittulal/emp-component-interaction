import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Child } from "./child/child";
import { EmpDashboard } from './emp-dashboard/emp-dashboard';
import {MatGridListModule} from '@angular/material/grid-list';
import { AdminDashboard } from './admin-dashboard/admin-dashboard';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Child, EmpDashboard, MatGridListModule, AdminDashboard],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('Employee Management Portal');
  userLoggedIn = true;
  childTextColor = 'blue';
}
