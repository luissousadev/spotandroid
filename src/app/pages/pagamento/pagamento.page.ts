import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { ToastController } from '@ionic/angular';

import { RentalService } from '../../services/rental.service';
import { getCardBrandLabel, PaymentService, SavedCard } from '../../services/payment.service';
import { RENTAL_DEPOSIT_VALUE, RENTAL_PRICING_TABLE } from '../../shared/pricing';
import { STATION } from '../../shared/station';
import { formatTimeBR } from '../../shared/datetime';

@Component({
  selector: 'app-pagamento',
  templateUrl: './pagamento.page.html',
  styleUrls: ['./pagamento.page.scss'],
  standalone: false,
})
export class PagamentoPage implements OnInit {
  stationCode = STATION.code;
  readonly stationName = STATION.name;
  readonly startTimeLabel = formatTimeBR(new Date().toISOString());

  readonly pricingTable = RENTAL_PRICING_TABLE;
  readonly depositValueLabel = RENTAL_DEPOSIT_VALUE.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  paymentCard: SavedCard | null = null;
  submitting = false;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly location: Location,
    private readonly rental: RentalService,
    private readonly payment: PaymentService,
    private readonly toastController: ToastController,
  ) {
    const fromQuery = this.route.snapshot.queryParamMap.get('estacao');
    if (fromQuery) {
      this.stationCode = fromQuery;
    }
  }

  ngOnInit(): void {
    const cards = this.payment.getCards();
    this.paymentCard = cards.find((c) => c.isDefault) ?? cards[0] ?? null;
  }

  goBack(): void {
    this.location.back();
  }

  brandLabel(brand: SavedCard['brand']): string {
    return getCardBrandLabel(brand);
  }

  async trocarCartao(): Promise<void> {
    await this.presentToast('Em breve você poderá trocar o cartão por aqui.');
  }

  async autorizar(): Promise<void> {
    if (!this.paymentCard) {
      await this.presentToast('Cadastre um cartão de crédito para continuar.');
      return;
    }

    this.submitting = true;
    this.rental.startRental(this.stationCode);
    this.submitting = false;
    this.router.navigateByUrl('/tabs/instrucoes-retirada');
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
