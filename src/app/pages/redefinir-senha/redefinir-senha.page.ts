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

    if (!this.email) {
      this.errorMessage = 'Informe seu e-mail para continuar.';
      return;
    }

    if (!this.auth.emailExists(this.email)) {
      this.errorMessage = 'Não encontramos uma conta com este e-mail.';
      return;
    }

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

    if (!this.codigo) {
      this.errorMessage = 'Digite o código recebido.';
      return;
    }

    if (this.codigo !== this.generatedCode) {
      this.errorMessage = 'Código inválido. Confira o console de desenvolvimento e tente novamente.';
      return;
    }

    this.step = 3;
  }

  alterarEmail(): void {
    this.errorMessage = '';
    this.codigo = '';
    this.step = 1;
  }

  salvarNovaSenha(): void {
    this.errorMessage = '';

    if (!this.novaSenha || !this.confirmarSenha) {
      this.errorMessage = 'Preencha os dois campos de senha.';
      return;
    }

    if (this.novaSenha.length < 6) {
      this.errorMessage = 'A senha deve ter pelo menos 6 caracteres.';
      return;
    }

    if (this.novaSenha !== this.confirmarSenha) {
      this.errorMessage = 'As senhas não conferem.';
      return;
    }

    this.submitting = true;
    const success = this.auth.resetPassword(this.email, this.novaSenha);
    this.submitting = false;

    if (!success) {
      this.errorMessage = 'Não foi possível atualizar a senha. Tente novamente.';
      return;
    }

    this.router.navigateByUrl('/login');
  }
}
