import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';

import { RentalService } from '../../services/rental.service';
import { formatCurrencyBRL } from '../../shared/pricing';
import { formatDateBR, formatTimeBR } from '../../shared/datetime';

interface HistoryViewItem {
  dateLabel: string;
  startLabel: string;
  endLabel: string;
  valueLabel: string;
  isFree: boolean;
}

@Component({
  selector: 'app-historico-de-uso',
  templateUrl: './historico-de-uso.page.html',
  styleUrls: ['./historico-de-uso.page.scss'],
  standalone: false,
})
export class HistoricoDeUsoPage implements OnInit {
  history: HistoryViewItem[] = [];

  constructor(
    private readonly rental: RentalService,
    private readonly location: Location,
  ) {}

  ngOnInit(): void {
    this.loadHistory();
  }

  /** Ionic mantém a página viva na pilha — recarrega o histórico ao voltar de outra tela. */
  ionViewWillEnter(): void {
    this.loadHistory();
  }

  goBack(): void {
    this.location.back();
  }

  private loadHistory(): void {
    this.history = this.rental.getHistory().map((entry) => ({
      dateLabel: formatDateBR(entry.endedAt),
      startLabel: formatTimeBR(entry.startedAt),
      endLabel: formatTimeBR(entry.endedAt),
      valueLabel: entry.value > 0 ? formatCurrencyBRL(entry.value) : 'Grátis',
      isFree: entry.value <= 0,
    }));
  }
}
