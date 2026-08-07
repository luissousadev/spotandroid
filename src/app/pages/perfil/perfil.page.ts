import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { AlertController } from '@ionic/angular';

import { AuthService, SpotUser } from '../../services/auth.service';
import { SPOT_ICONS } from '../../shared/icons';

interface ProfileMenuItem {
  icon: SafeHtml;
  label: string;
  action: () => void;
}

/** Termos e Política de Privacidade vivem no site institucional, não no app. */
const TERMOS_URL = 'https://spotrio.com.br/termos.html';
const PRIVACIDADE_URL = 'https://spotrio.com.br/privacidade.html';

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

  readonly accountItems: ProfileMenuItem[];
  readonly legalItems: ProfileMenuItem[];
  readonly dangerItems: ProfileMenuItem[];

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
    private readonly alertController: AlertController,
    private readonly sanitizer: DomSanitizer,
  ) {
    // Os SVGs em SPOT_ICONS são conteúdo estático/confiável (não vêm de
    // usuário nem de rede) — bypassSecurityTrustHtml é seguro aqui.
    const icon = (svg: string): SafeHtml => this.sanitizer.bypassSecurityTrustHtml(svg);

    this.accountItems = [
      {
        icon: icon(SPOT_ICONS.person),
        label: 'Dados pessoais',
        action: () => this.router.navigateByUrl('/tabs/dados-pessoais'),
      },
      {
        icon: icon(SPOT_ICONS.lock),
        label: 'Alterar senha',
        action: () => this.router.navigateByUrl('/tabs/alterar-senha'),
      },
      {
        icon: icon(SPOT_ICONS.barChart),
        label: 'Histórico de uso',
        action: () => this.router.navigateByUrl('/tabs/historico-de-uso'),
      },
      {
        icon: icon(SPOT_ICONS.card),
        label: 'Dados de pagamento',
        action: () => this.router.navigateByUrl('/tabs/dados-pagamento'),
      },
    ];

    this.legalItems = [
      {
        icon: icon(SPOT_ICONS.document),
        label: 'Termos e condições',
        action: () => this.openTermos(),
      },
      {
        icon: icon(SPOT_ICONS.shield),
        label: 'Política de privacidade',
        action: () => this.openPrivacidade(),
      },
    ];

    this.dangerItems = [
      { icon: icon(SPOT_ICONS.logOut), label: 'Sair da conta', action: () => this.logout() },
      { icon: icon(SPOT_ICONS.trash), label: 'Excluir conta', action: () => this.confirmDeleteAccount() },
    ];
  }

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

  private openTermos(): void {
    window.open(TERMOS_URL, '_blank', 'noopener,noreferrer');
  }

  private openPrivacidade(): void {
    window.open(PRIVACIDADE_URL, '_blank', 'noopener,noreferrer');
  }

  private deleteAccount(): void {
    if (this.user) {
      this.auth.deleteAccount(this.user.id);
    }
    this.router.navigateByUrl('/login');
  }
}
