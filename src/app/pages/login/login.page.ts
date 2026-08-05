import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage {
  email = '';
  password = '';
  showPassword = false;
  errorMessage = '';
  submitting = false;

  constructor(
    private readonly router: Router,
    private readonly location: Location,
    private readonly auth: AuthService,
  ) {}

  goBack(): void {
    this.location.back();
  }

  goToCreateAccount(): void {
    this.router.navigateByUrl('/criar-conta');
  }

  forgotPassword(): void {
    this.errorMessage = '';
    this.router.navigate(['/redefinir-senha'], {
      queryParams: this.email ? { email: this.email } : undefined,
    });
  }

  login(): void {
    this.errorMessage = '';

    if (!this.email || !this.password) {
      this.errorMessage = 'Preencha e-mail e senha para continuar.';
      return;
    }

    this.submitting = true;
    // Tenta autenticar de verdade (se a conta existir, a Home já mostra o nome
    // do usuário). Mas, como o app ainda não exige autenticação, seguimos para
    // a Home mesmo sem uma conta cadastrada — útil enquanto não há backend.
    this.auth.login(this.email, this.password);
    this.submitting = false;

    this.router.navigateByUrl('/tabs/home');
  }
}
