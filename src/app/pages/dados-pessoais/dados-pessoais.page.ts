import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { ToastController } from '@ionic/angular';

import { AuthService, SpotUser } from '../../services/auth.service';
import { COUNTRIES, DEFAULT_COUNTRY } from '../../shared/countries';
import { maskDate, maskPhone } from '../../shared/input-masks';
import { isValidEmail } from '../../shared/validators';

interface IonInputChangeEvent extends CustomEvent {
  detail: { value?: string | null };
}

@Component({
  selector: 'app-dados-pessoais',
  templateUrl: './dados-pessoais.page.html',
  styleUrls: ['./dados-pessoais.page.scss'],
  standalone: false,
})
export class DadosPessoaisPage implements OnInit {
  readonly countries = COUNTRIES;

  private user: SpotUser | null = null;

  nome = '';
  email = '';
  /** Travados: definidos no cadastro e ainda não editáveis pelo usuário. */
  nacionalidade = DEFAULT_COUNTRY.name;
  cpf = '';

  telefonePais = DEFAULT_COUNTRY.dial;
  telefone = '';
  dataNascimento = '';

  errorMessage = '';
  submitting = false;

  constructor(
    private readonly auth: AuthService,
    private readonly location: Location,
    private readonly toastController: ToastController,
  ) {}

  ngOnInit(): void {
    this.loadUser();
  }

  /** Ionic mantém a página viva na pilha — recarrega os dados ao voltar de outra tela. */
  ionViewWillEnter(): void {
    this.loadUser();
  }

  get nationalityFlagCode(): string {
    return this.countries.find((c) => c.name === this.nacionalidade)?.code ?? 'br';
  }

  get selectedDialFlagCode(): string {
    return this.countries.find((c) => c.dial === this.telefonePais)?.code ?? 'br';
  }

  goBack(): void {
    this.location.back();
  }

  onPhoneInput(event: IonInputChangeEvent): void {
    this.telefone = maskPhone(event.detail.value ?? '');
  }

  onDateInput(event: IonInputChangeEvent): void {
    this.dataNascimento = maskDate(event.detail.value ?? '');
  }

  async salvarAlteracoes(): Promise<void> {
    this.errorMessage = '';

    if (!this.nome.trim() || !this.email.trim() || !this.telefone.trim() || !this.dataNascimento.trim()) {
      this.errorMessage = 'Preencha todos os campos para continuar.';
      return;
    }

    if (!isValidEmail(this.email)) {
      this.errorMessage = 'Informe um e-mail válido.';
      return;
    }

    if (!this.user) {
      this.errorMessage = 'Não foi possível identificar o usuário.';
      return;
    }

    if (this.auth.emailTakenByAnother(this.email, this.user.id)) {
      this.errorMessage = 'Este e-mail já está em uso por outra conta.';
      return;
    }

    this.submitting = true;
    this.auth.updateUser(this.user.id, {
      nome: this.nome.trim(),
      email: this.email.trim(),
      telefonePais: this.telefonePais,
      telefone: this.telefone,
      dataNascimento: this.dataNascimento,
    });
    this.submitting = false;

    await this.presentToast('Dados atualizados com sucesso.');
  }

  private loadUser(): void {
    this.user = this.auth.getCurrentUser();
    if (!this.user) {
      return;
    }

    this.nome = this.user.nome;
    this.email = this.user.email;
    this.nacionalidade = this.user.nacionalidade;
    this.cpf = this.user.cpf;
    this.telefonePais = this.user.telefonePais;
    this.telefone = this.user.telefone;
    this.dataNascimento = this.user.dataNascimento;
  }

  private async presentToast(message: string): Promise<void> {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'bottom',
    });
    await toast.present();
  }
}
