import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';

import { AuthService } from '../../services/auth.service';

type ResetStep = 1 | 2 | 3;

@Component({
  selector: 'app-redefinir-senha',
  templateUrl: './redefinir-senha.page.html',
  styleUrls: ['./redefinir-senha.page.scss'],
  standalone: false,
})
export class RedefinirSenhaPage implements OnInit {
  step: ResetStep = 1;

  email = '';
  codigo = '';
  novaSenha = '';
  confirmarSenha = '';

  showPassword = false;
  showConfirmPassword = false;
  errorMessage = '';
  submitting = false;

  /** Código gerado localmente — este protótipo não tem backend/e-mail real. */
  private generatedCode = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly location: Location,
    private readonly auth: AuthService,
  ) {}

  ngOnInit(): void {
    const emailFromQuery = this.route.snapshot.queryParamMap.get('email');
    if (emailFromQuery) {
      this.email = emailFromQuery;
    }
  }

  get stepDescription(): string {
    switch (this.step) {
      case 1:
        return 'Informe seu e-mail para receber um código de confirmação e o link de redefinição.';
      case 2:
        return 'Digite o código enviado para liberar a troca de senha.';
      case 3:
        return 'Código confirmado. Agora crie uma nova senha para sua conta.';
    }
  }

  goBack(): void {
    this.errorMessage = '';
    if (this.step > 1) {
      this.step = (this.step - 1) as ResetStep;
      return;
    }
    this.location.back();
  }

  solicitarCodigo(): void {
    this.errorMessage = '';
    this.submitting = true;
    this.generatedCode = Math.floor(100000 + Math.random() * 900000).toString();
    // ⚠️ Protótipo sem backend/e-mail real: o código é apenas registrado no console.
    console.info(`[Spot] Código de verificação (dev): ${this.generatedCode}`);
    this.submitting = false;
    this.codigo = '';
    this.step = 2;
  }

  validarCodigo(): void {
    this.errorMessage = '';
    this.step = 3;
  }

  alterarEmail(): void {
    this.errorMessage = '';
    this.codigo = '';
    this.step = 1;
  }

  salvarNovaSenha(): void {
    this.errorMessage = '';
    this.submitting = true;
    // Ignora o resultado (conta pode nem existir ainda neste fluxo de QA visual).
    this.auth.resetPassword(this.email, this.novaSenha);
    this.submitting = false;
    this.router.navigateByUrl('/login');
  }
}
