import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface User {
  username: string;
  password: string;
}

@Component({
  selector: 'app-log-in',
  imports: [CommonModule, FormsModule],
  templateUrl: './log-in.html',
  styleUrl: './log-in.css',
})

export class LogIn {

  username = '';
  password = '';

  // signup model
  newUsername = '';
  newPassword = '';
  confirmPassword = '';

  // UI state
  showSignup = false;
  message = '';
  isSuccess = false;

   constructor(private router: Router) {}

   private getStoredUsers(): User[] {
    const raw = localStorage.getItem('users');
    return raw ? JSON.parse(raw) as User[] : [];
  }

   private saveStoredUsers(users: User[]) {
    localStorage.setItem('users', JSON.stringify(users));
  }

    toggleSignup() {
    this.clearMessages();
    this.showSignup = !this.showSignup;
    // reset fields when switching
    this.newUsername = '';
    this.newPassword = '';
    this.confirmPassword = '';
  }

   clearMessages() {
    this.message = '';
    this.isSuccess = false;
  }

   register(signupForm: any) {
    this.clearMessages();

    if (signupForm.invalid) {
      this.message = 'Please fill all required signup fields correctly.';
      this.isSuccess = false;
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.message = 'Password and Confirm Password do not match.';
      this.isSuccess = false;
      return;
    }

    const users = this.getStoredUsers();
    const exists = users.some(u => u.username.toLowerCase() === this.newUsername.trim().toLowerCase());

    if (exists) {
      this.message = 'Username already exists. Please choose another.';
      this.isSuccess = false;
      return;
    }

    const user: User = {
      username: this.newUsername.trim(),
      password: this.newPassword
    };

    users.push(user);
    this.saveStoredUsers(users);

    this.message = 'Account created successfully. You can login now.';

   

    // optionally show login form again
    setTimeout(() => {
      this.showSignup = false;
      // clear signup fields
      this.newUsername = '';
      this.newPassword = '';
      this.confirmPassword = '';
    }, 300);
  }

  login(loginForm: any) {
    this.clearMessages();

    if (loginForm.invalid) {
      this.message = 'Please enter username and password.';
      this.isSuccess = false;
      return;
    }

    const users = this.getStoredUsers();
    const found = users.find(u =>
      u.username.toLowerCase() === this.username.trim().toLowerCase() &&
      u.password === this.password
    );

    if (found) {
      // store current user if needed
      localStorage.setItem('currentUser', JSON.stringify({ username: found.username }));
      this.message = 'Login successful!';
      this.isSuccess = true;
      this.router.navigate(['/data-binding']);
    } else {
      this.message = 'Invalid username or password.';
      this.isSuccess = false;
    }
  }


}
