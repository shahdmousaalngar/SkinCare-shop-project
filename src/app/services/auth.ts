import { Injectable } from '@angular/core';

interface User {
  fullName: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private users: User[] = [];

  signup(fullName: string, email: string, password: string): boolean {
    // تحقق اذا المستخدم موجود
    if (this.users.find(u => u.email === email)) {
      return false;
    }
    this.users.push({ fullName, email, password });
    return true;
  }

  login(email: string, password: string): boolean {
    return !!this.users.find(u => u.email === email && u.password === password);
  }
}

