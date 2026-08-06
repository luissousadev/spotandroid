import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { ToastController } from '@ionic/angular';

import { getCardBrandLabel, PaymentService, SavedCard } from '../../services/payment.service';

@Component({
  selector: 'app-dados-pagamento',
  templateUrl: './dados-pagamento.page.html',
  styleUrls: ['./dados-pagamento.page.scss'],
  standalone: false,
})
export class DadosPagamentoPage implements OnInit {
  cards: SavedCard[] = [];

  constructor(
    private readonly payment: PaymentService,
    private readonly location: Location,
    private readonly toastController: ToastController,
  ) {}

  ngOnInit(): void {
    this.loadCards();
  }

  /** Ionic mantém a página viva na pilha — recarrega os cartões ao voltar de outra tela. */
  ionViewWillEnter(): void {
    this.loadCards();
  }

  goBack(): void {
    this.location.back();
  }

  brandLabel(brand: SavedCard['brand']): string {
    return getCardBrandLabel(brand);
  }

  async adicionarCartao(): Promise<void> {
    const toast = await this.toastController.create({
      message: 'Em breve você poderá adicionar novos cartões por aqui.',
      duration: 2200,
      position: 'bottom',
    });
    await toast.present();
  }

  private loadCards(): void {
    this.cards = this.payment.getCards();
  }
}
