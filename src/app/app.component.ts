import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NaviComponent } from './component/navi/navi.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, NaviComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'FGE';
}
