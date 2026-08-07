import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

import { AuthService } from '../../services/auth.service';
import { COUNTRIES, DEFAULT_COUNTRY } from '../../shared/countries';
import { brDateToIso, isoDateToBr, maskCpf, maskDate, maskPhone } from '../../shared/input-masks';
import { isValidCpf } from '../../shared/validators';

interface IonInputChangeEvent extends CustomEvent {
  detail: { value?: string | null };
}

interface IonDatetimeChangeEvent extends CustomEvent {
  detail: { value?: string | string[] | null };
}

@Component({
  selector: 'app-criar-conta',
  templateUrl: './criar-conta.page.html',
  styleUrls: ['./criar-conta.page.scss'],
  standalone: false,
})
export class CriarContaPage {
  readonly countries = COUNTRIES;
  /** Termos e Política de Privacidade vivem no site institucional, não no app. */
  readonly termosUrl = 'https://spotrio.com.br/termos.html';
  readonly privacidadeUrl = 'https://spotrio.com.br/privacidade.html';

  nome = '';
  email = '';
  nacionalidade = DEFAULT_COUNTRY.name;
  cpf = '';
  telefonePais = DEFAULT_COUNTRY.dial;
  telefone = '';
  dataNascimento = '';
  senha = '';
  confirmarSenha = '';
  aceitaTermos = false;
  aceitaComunicacoes = false;

  showPassword = false;
  showConfirmPassword = false;
  errorMessage = '';
  submitting = false;

  readonly maxDob = new Date().toISOString();

  constructor(
    private readonly router: Router,
    private readonly location: Location,
    private readonly auth: AuthService,
  ) {}

  get selectedNationalityFlagCode(): string {
    return this.countries.find((c) => c.name === this.nacionalidade)?.code ?? 'br';
  }

  get selectedDialFlagCode(): string {
    return this.countries.find((c) => c.dial === this.telefonePais)?.code ?? 'br';
  }

  get datePickerValue(): string | undefined {
    return brDateToIso(this.dataNascimento);
  }

  get passwordsMatch(): boolean {
    return !this.confirmarSenha || this.senha === this.confirmarSenha;
  }

  goBack(): void {
    this.location.back();
  }

  onCpfInput(event: IonInputChangeEvent): void {
    this.cpf = maskCpf(event.detail.value ?? '');
  }

  onPhoneInput(event: IonInputChangeEvent): void {
    this.telefone = maskPhone(event.detail.value ?? '');
  }

  onDateInput(event: IonInputChangeEvent): void {
    this.dataNascimento = maskDate(event.detail.value ?? '');
  }

  onDatePicked(event: IonDatetimeChangeEvent): void {
    const raw = event.detail.value;
    const iso = Array.isArray(raw) ? raw[0] : raw;
    if (iso) {
      this.dataNascimento = isoDateToBr(iso);
    }
  }

  criarConta(): void {
    this.errorMessage = '';

    if (
      !this.nome ||
      !this.email ||
      !this.cpf ||
      !this.telefone ||
      !this.dataNascimento ||
      !this.senha ||
      !this.confirmarSenha
    ) {
      this.errorMessage = 'Preencha todos os campos para continuar.';
      return;
    }

    if (!isValidCpf(this.cpf)) {
      this.errorMessage = 'Informe um CPF válido.';
      return;
    }

    if (this.senha.length < 6) {
      this.errorMessage = 'A senha deve ter pelo menos 6 caracteres.';
      return;
    }

    if (this.senha !== this.confirmarSenha) {
      this.errorMessage = 'As senhas não conferem.';
      return;
    }

    if (!this.aceitaTermos) {
      this.errorMessage = 'É necessário aceitar os Termos e Condições e a Política de Privacidade.';
      return;
    }

    this.submitting = true;
    try {
      this.auth.register({
        nome: this.nome,
        email: this.email,
        nacionalidade: this.nacionalidade,
        cpf: this.cpf,
        telefonePais: this.telefonePais,
        telefone: this.telefone,
        dataNascimento: this.dataNascimento,
        senha: this.senha,
        aceitaComunicacoes: this.aceitaComunicacoes,
      });
      this.router.navigateByUrl('/tabs/home');
    } catch (err) {
      this.errorMessage = err instanceof Error ? err.message : 'Não foi possível criar a conta.';
    } finally {
      this.submitting = false;
    }
  }
}
