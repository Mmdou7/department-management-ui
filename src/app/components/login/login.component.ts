import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { KeycloakService } from '../../_services/auth/keycloak.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent implements OnInit {

  constructor(
    private keycloakService: KeycloakService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {

    if (localStorage.getItem('kc_logged_in')) {
      this.router.navigate(['/departments'], { replaceUrl: true });
      return;
    }
    this.route.queryParams.subscribe(params => {
      const code = params['code'];

      if (code) {
        console.log('Found code from Keycloak, attempting exchange...', code);

        this.keycloakService.exchangeCodeForToken(code).subscribe({
          next: (res) => {
            localStorage.setItem('access_token', res.access_token);
            localStorage.setItem('refresh_token', res.refresh_token);
            localStorage.setItem('kc_logged_in', 'true');

            window.history.replaceState({}, document.title, '/login');

            this.router.navigate(['/departments'], { replaceUrl: true });
          },
          error: (err) => {
            console.error('CRITICAL: Token exchange failed!', err);
            alert('Login failed during token exchange. Check console details.');
          }
        });
      }
    });
  }

  login() {
    this.keycloakService.login();
  }
}