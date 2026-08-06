import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { ToastController } from '@ionic/angular';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-alterar-senha',
  templateUrl: './alterar-senha.page.html',
  styleUrls: ['./alterar-senha.page.scss'],
  standalone: false,
})
export class AlterarSenhaPage {
  senhaAtual = '';
  novaSenha = '';
  confirmarNovaSenha = '';

  showCurrentPassword = false;
  showNewPassword = false;
  showConfirmPassword = false;

  errorMessage = '';
  submitting = false;

  constructor(
    private readonly auth: AuthService,
    private readonly location: Location,
    private readonly toastController: ToastController,
  ) {}

  goBack(): void {
    this.location.back();
  }

  async alterarSenha(): Promise<void> {
    this.errorMessage = '';

    if (!this.senhaAtual || !this.novaSenha || !this.confirmarNovaSenha) {
      this.errorMessage = 'Preencha todos os campos para continuar.';
      return;
    }

    if (this.novaSenha.length < 6) {
      this.errorMessage = 'A nova senha deve ter pelo menos 6 caracteres.';
      return;
    }

    if (this.novaSenha !== this.confirmarNovaSenha) {
      this.errorMessage = 'As senhas não conferem.';
      return;
    }

    const user = this.auth.getCurrentUser();
    if (!user) {
      this.errorMessage = 'Não foi possível identificar o usuário.';
      return;
    }

    this.submitting = true;
    const result = this.auth.changePassword(user.id, this.senhaAtual, this.novaSenha);
    this.submitting = false;

    if (result === 'invalid-current') {
      this.errorMessage = 'Senha atual incorreta.';
      return;
    }

    if (result !== 'ok') {
      this.errorMessage = 'Não foi possível atualizar a senha. Tente novamente.';
      return;
    }

    this.senhaAtual = '';
    this.novaSenha = '';
    this.confirmarNovaSenha = '';

    await this.presentToast('Senha alterada com sucesso.');
    this.location.back();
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
