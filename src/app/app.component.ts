import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div style="text-align:center">
      <h1>Welcome to Angular 20 with Server-Side Rendering!</h1>
      <img width="300" alt="Angular Logo" src="https://angular.dev/assets/images/ng-image.jpg">
    </div>
    <div style="padding: 20px; text-align: center;">
      <h3>Environment Variable Check:</h3>
      <p id="envvars">Variables: {{envVarsString}}</p>
    </div>
    <router-outlet></router-outlet>
  `,
  styles: []
})
export class AppComponent {
  title = 'angular20-app';
  envVarsString = 'Loaded Successfully!';
}
