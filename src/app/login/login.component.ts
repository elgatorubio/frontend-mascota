import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  showUsernameError: boolean = false;
  showPasswordError: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  onLogin(): void {
    this.showUsernameError = !this.username.trim();
    this.showPasswordError = !this.password.trim();

    if (!this.showUsernameError && !this.showPasswordError) {
      if (this.authService.login(this.username, this.password)) {
        this.router.navigate(['/main']);
      }
    }
  }
}