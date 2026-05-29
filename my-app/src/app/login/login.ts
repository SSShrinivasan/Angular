// 
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  userId = '';
  password = '';
  role = 'General User';
  loading = false;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  login(): void {
    this.loading = true;

    const loginData = {
      userId: this.userId,
      password: this.password,
      role: this.role
    };

    this.http.post('http://localhost:3000/api/auth/login', loginData)
      .subscribe({
        next: (response: any) => {
          console.log(response);
          this.loading = false;

          if (response.success) {
            localStorage.setItem('user', JSON.stringify(response.user));
            this.router.navigate(['/dashboard']);
          }
        },
        error: (error) => {
          this.loading = false;
          console.error(error);
          alert('Invalid Credentials');
        }
      });
  } // <-- Properly closes login()
} // <-- Properly closes LoginComponent