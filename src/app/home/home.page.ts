import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  email = '';
  password = '';
  language = 'pt-BR';
  showPassword = false;

  constructor() {}

  login(): void {
    if (!this.email || !this.password) {
      return;
    }

    console.info('Login pronto para ser integrado ao seu backend.');
  }

}
