import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './child.html',
  styleUrls: ['./child.css'],
})
export class Child implements OnInit {


  @Input() loggedIn: boolean = false;
  @Input() textColor: string = 'blue';

  ngOnInit(): void {
    // Initialization logic here
  }

}
