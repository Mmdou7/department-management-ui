import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class KeycloakService {
  private realmUrl = 'http://localhost:8080/realms/DepartmentRealm/protocol/openid-connect';
  private clientId = 'department-api';
  private redirectUri = 'http://localhost:4200/login';

  constructor(private http: HttpClient) {}

  login() {
    const url = `${this.realmUrl}/auth` +
      `?client_id=${this.clientId}` +
      `&response_type=code` +
      `&scope=openid` +
      `&redirect_uri=${encodeURIComponent(this.redirectUri)}`;
    window.location.href = url;
  }

  // 2. Exchange Authorization Code for real Tokens (Access & Refresh Tokens)
  exchangeCodeForToken(code: string): Observable<any> {
    const payload = new HttpParams()
      .set('grant_type', 'authorization_code')
      .set('client_id', this.clientId)
      .set('code', code)
      .set('redirect_uri', this.redirectUri);

    return this.http.post(`${this.realmUrl}/token`, payload.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    });
  }

  logout() {
    // Clear local app credentials first
    localStorage.clear();

    // Redirect browser to Keycloak to kill the SSO cookie session
    const logoutUrl = `${this.realmUrl}/logout` +
      `?client_id=${this.clientId}` +
      `&post_logout_redirect_uri=${encodeURIComponent(this.redirectUri)}`;

    window.location.href = logoutUrl;
  }
}