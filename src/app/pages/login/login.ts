import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  userEmail: string = '';
  userPassword: string = '';

  constructor(private router: Router, private authService: AuthService) {}

  onLogin(): void {
    const isValid = this.authService.login(this.userEmail, this.userPassword);

    if (isValid) {
      alert('Login successful!');
      this.router.navigate(['/']);
    } else {
      alert('Invalid email or password. Please sign up first or check your credentials.');
    }
  }
}

// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router, RouterLink } from '@angular/router'; 

// @Component({
//   selector: 'app-login',
//   standalone: true,
//   imports: [CommonModule, FormsModule, RouterLink],
//   templateUrl: './login.html',
//   styleUrls: ['./login.scss']
// })
// export class LoginComponent {
//   userEmail: string = '';
//   userPassword: string = '';

//   users = [
//     { email: 'test@example.com', password: '123456' }  // مثال على بيانات مستخدم موجودة
//   ];

//   constructor(private router: Router) {}

//   onLogin(): void {
//     const userFound = this.users.find(user => 
//       user.email === this.userEmail && user.password === this.userPassword
//     );

//     if (userFound) {
//       console.log('Login successful:', userFound);
//       this.router.navigate(['/']);
//     } else {
//       alert('Invalid email or password. Please sign up first or check your credentials.');
//     }
//   }
// }

