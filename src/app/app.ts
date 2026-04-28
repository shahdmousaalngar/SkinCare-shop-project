import { Component , signal} from '@angular/core';
import { Navbar } from "./components/navbar/navbar";
import { RouterOutlet } from '@angular/router'; 

@Component({
  selector: 'app-root',
  imports: [Navbar, RouterOutlet],
  templateUrl: './app.html',
  standalone: true,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal ('web-skin-care');
}
