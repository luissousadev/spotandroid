import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { RentalService } from '../../services/rental.service';
import { formatTimeBR } from '../../shared/datetime';
import { formatDurationShort, getRentalPricingTier } from '../../shared/pricing';

@Component({
  selector: 'app-cadeira-devolvida',
  templateUrl: './cadeira-devolvida.page.html',
  styleUrls: ['./cadeira-devolvida.page.scss'],
  standalone: false,
})
export class CadeiraDevolvidaPage implements OnInit {
  stationCode = '';
  startTimeLabel = '';
  endTimeLabel = '';
  totalTimeLabel = '';
  tierLabel = '';
  totalLabel = '';
  isFree = false;

  constructor(
    private readonly rental: RentalService,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    // O uso recém-concluído é sempre o primeiro do histórico (endRental insere no início).
    const [lastUse] = this.rental.getHistory();
    if (!lastUse) {
      // Acesso direto à rota sem nenhum uso concluído — não há o que confirmar.
      this.router.navigateByUrl('/tabs/home');
      return;
    }

    const start = new Date(lastUse.startedAt);
    const end = new Date(lastUse.endedAt);
    const elapsedMs = end.getTime() - start.getTime();
    const tier = getRentalPricingTier(elapsedMs);

    this.stationCode = lastUse.stationCode;
    this.startTimeLabel = formatTimeBR(lastUse.startedAt);
    this.endTimeLabel = formatTimeBR(lastUse.endedAt);
    this.totalTimeLabel = formatDurationShort(elapsedMs);
    this.tierLabel = tier.label;
    this.totalLabel = tier.value;
    this.isFree = lastUse.value <= 0;
  }

  verHistorico(): void {
    this.router.navigateByUrl('/tabs/historico-de-uso');
  }

  concluir(): void {
    this.router.navigateByUrl('/tabs/home');
  }
}
