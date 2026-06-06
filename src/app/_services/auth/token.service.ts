import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TokenService {

  getCode(): string | null {
  const params = new URLSearchParams(window.location.search);
  const code = params.get('code');

  if (code) {
    localStorage.setItem('kc_code', code);
  }

  return code || localStorage.getItem('kc_code');
}

isLoggedIn(): boolean {
  return !!localStorage.getItem('kc_logged_in');
}

setLoggedIn(): void {
  localStorage.setItem('kc_logged_in', 'true');
}
}