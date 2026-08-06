import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';

import { AuthService, SpotUser } from '../../services/auth.service';

interface ProfileMenuItem {
  icon: string;
  label: string;
  action: () => void;
}

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: false,
})
export class PerfilPage implements OnInit {
  user: SpotUser | null = null;

  readonly appVersion = '1.0.0';
  readonly companyName = 'SPOT TECNOLOGIA E SERVIÇOS LTDA';
  readonly companyCnpj = 'CNPJ 67.512.318/0001-22';
  readonly copyrightYear = new Date().getFullYear();

  readonly accountItems: ProfileMenuItem[] = [
    {
      icon: 'person-outline',
      label: 'Dados pessoais',
      action: () => this.router.navigateByUrl('/tabs/dados-pessoais'),
    },
    {
      icon: 'lock-closed-outline',
      label: 'Alterar senha',
      action: () => this.comingSoon('Em breve você poderá alterar sua senha por aqui.'),
    },
    {
      icon: 'bar-chart-outline',
      label: 'Histórico de uso',
      action: () => this.comingSoon('Em breve você poderá consultar seu histórico de uso por aqui.'),
    },
    {
      icon: 'card-outline',
      label: 'Dados de pagamento',
      action: () => this.comingSoon('Em breve você poderá gerenciar seus dados de pagamento por aqui.'),
    },
  ];

  readonly legalItems: ProfileMenuItem[] = [
    {
      icon: 'document-text-outline',
      label: 'Termos e condições',
      action: () => this.comingSoon('Em breve os termos e condições estarão disponíveis por aqui.'),
    },
    {
      icon: 'shield-checkmark-outline',
      label: 'Política de privacidade',
      action: () => this.comingSoon('Em breve a política de privacidade estará disponível por aqui.'),
    },
  ];

  readonly dangerItems: ProfileMenuItem[] = [
    { icon: 'log-out-outline', label: 'Sair da conta', action: () => this.logout() },
    { icon: 'trash-outline', label: 'Excluir conta', action: () => this.confirmDeleteAccount() },
  ];

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
    private readonly alertController: AlertController,
    private readonly toastController: ToastController,
  ) {}

  ngOnInit(): void {
    this.user = this.auth.getCurrentUser();
  }

  /** Ionic mantém a página viva na pilha — reavalia a sessão ao voltar de outra tela. */
  ionViewWillEnter(): void {
    this.user = this.auth.getCurrentUser();
  }

  get displayName(): string {
    return this.user?.nome?.split(' ')[0] ?? 'Visitante';
  }

  get initial(): string {
    return this.displayName.charAt(0).toUpperCase();
  }

  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }

  async confirmDeleteAccount(): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Excluir conta',
      message: 'Essa ação é permanente e não pode ser desfeita. Deseja continuar?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          role: 'destructive',
          handler: () => this.deleteAccount(),
        },
      ],
    });
    await alert.present();
  }

  private deleteAccount(): void {
    if (this.user) {
      this.auth.deleteAccount(this.user.id);
    }
    this.router.navigateByUrl('/login');
  }

  private async comingSoon(message: string): Promise<void> {
    const toast = await this.toastController.create({
      message,
      duration: 2200,
      position: 'bottom',
    });
    await toast.present();
  }
}
