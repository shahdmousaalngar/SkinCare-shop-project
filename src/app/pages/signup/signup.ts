import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrls: ['./signup.scss']
})
export class SignupComponent {
  fullName: string = '';
  userEmail: string = '';
  userPassword: string = '';
  confirmPassword: string = '';

  constructor(private router: Router, private authService: AuthService) {}

  onSignup(): void {
    if (this.userPassword !== this.confirmPassword) {
      alert('Password and confirmation do not match!');
      return;
    }

    const success = this.authService.signup(this.fullName, this.userEmail, this.userPassword);

    if (success) {
      alert('Signup successful! Please login now.');
      this.router.navigate(['/login']);
    } else {
      alert('This email is already registered. Please login or use another email.');
    }
  }
}

// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router, RouterLink } from '@angular/router'; 

// @Component({
//   selector: 'app-signup',
//   standalone: true,
//   imports: [CommonModule, FormsModule, RouterLink],
//   templateUrl: './signup.html',
//   styleUrls: ['./signup.scss']
// })
// export class SignupComponent {
//   fullName: string = '';
//   userEmail: string = '';
//   userPassword: string = '';
//   confirmPassword: string = '';

//   constructor(private router: Router) {} 

//   onSignup(): void {
//     if (this.userPassword !== this.confirmPassword) {
//       alert('Password and confirmation do not match!');
//       return;
//     }

//     console.log('Signup attempt:', {
//       name: this.fullName,
//       email: this.userEmail
//     });
    
//     this.router.navigate(['/']);
//   }
// }
