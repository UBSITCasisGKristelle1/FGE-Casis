import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  // Primitive variables
  applicationTitle: string = 'Welcome to FGE Application';
  description: string = 'This is a modern Angular application designed to provide an excellent user experience';
  userCount: number = 1250;
  isActive: boolean = true;
  version: number = 1.0;
  welcomeMessage: string = 'Hello! Welcome to our application. We are excited to have you here.';
}
