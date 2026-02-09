import { Component, NgModule } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

// Custom Interface for User Profile
interface UserProfile {
  id: number;
  name: string;
  email: string;
  age: number;
  location: string;
  bio: string;
  joinDate: string;
  profession: string;
}

@Component({
  selector: 'app-profile',
  imports: [RouterOutlet],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  // User object using the custom interface
  user: UserProfile = {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@gmail.com',
    age: 28,
    location: 'San Francisco, CA',
    bio: 'Full-stack developer passionate about creating beautiful and functional web applications. Coffee enthusiast and open-source contributor.',
    joinDate: 'January 15, 2026',
    profession: 'Senior Software Engineer'
  };
}
