import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  users: any[] = [];
  loading = true;
  currentUser: any;

 constructor(
  private userService: UserService,
  private router: Router,
  private cdr: ChangeDetectorRef
) {}
  ngOnInit(): void {
    const userData = localStorage.getItem('user');

    if (userData) {
      this.currentUser = JSON.parse(userData);
    }

    this.getUsers();
  }

  getUsers(): void {
    this.loading = true;

    this.userService.getUsers()
      .subscribe({
        next: (response) => {
          console.log('Users:', response);

         if (this.currentUser.role === 'Admin') {
  this.users = response;
} else {
  this.users = response.filter(
    u => u.id === this.currentUser.id
  );
}
          this.loading = false;

          console.log('Loading:', this.loading);

          // Forces UI refresh if Angular view is not updating
          this.cdr.detectChanges();
        },

        error: (error) => {
          console.error('Users API error:', error);

          this.users = [];
          this.loading = false;

          this.cdr.detectChanges();
        }
      });
  }

  logout(): void {
    localStorage.removeItem('user');
    this.router.navigate(['/']);
  }

  deleteUser(id: number): void {
    this.users = this.users.filter(user => user.id !== id);
  }
}