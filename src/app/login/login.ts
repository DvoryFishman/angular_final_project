import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GymData } from '../gym-data';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login {
  name: string = '';
  password: string = '';

  constructor(private router: Router, private gymData: GymData) { }

  login() {
    if (this.gymData.teachers.includes(this.name)) {
      this.router.navigate(['/classes-list']);
    }
    else
      if (this.gymData.secretary.includes(this.name)) {
        this.router.navigate(['/registration']);
      }
      else{
        alert("User not found");
      }
  }
}
