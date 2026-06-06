import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { KeycloakService } from './_services/auth/keycloak.service';
import { TokenService } from './_services/auth/token.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

}