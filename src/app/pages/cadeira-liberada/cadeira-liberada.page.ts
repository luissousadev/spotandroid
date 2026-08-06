import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { RentalService } from '../../services/rental.service';
import { formatTimeBR } from '../../shared/datetime';

@Component({
  selector: 'app-cadeira-liberada',
  templateUrl: './cadeira-liberada.page.html',
  styleUrls: ['./cadeira-liberada.page.scss'],
  standalone: false,
})
export class CadeiraLiberadaPage implements OnInit {
  stationCode = '';
  startTimeLabel = '';

  constructor(
    private readonly rental: RentalService,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    // A porta/horário vêm do aluguel recém-iniciado (fonte única de verdade),
    // em vez de refazer o relógio aqui — evita divergir do que a Home mostra.
    const active = this.rental.getActiveRental();
    if (!active) {
      // Acesso direto à rota sem aluguel ativo — não há o que confirmar.
      this.router.navigateByUrl('/tabs/home');
      return;
    }

    this.stationCode = active.stationCode;
    this.startTimeLabel = formatTimeBR(active.startedAt);
  }

  falarConosco(): void {
    this.router.navigateByUrl('/tabs/fale-conosco');
  }

  confirmar(): void {
    this.router.navigateByUrl('/tabs/home');
  }
}
