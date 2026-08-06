import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

import { RentalService } from '../../services/rental.service';

@Component({
  selector: 'app-instrucoes-retirada',
  templateUrl: './instrucoes-retirada.page.html',
  styleUrls: ['./instrucoes-retirada.page.scss'],
  standalone: false,
})
export class InstrucoesRetiradaPage implements OnInit {
  stationCode = '';

  constructor(
    private readonly rental: RentalService,
    private readonly router: Router,
    private readonly location: Location,
  ) {}

  ngOnInit(): void {
    // O aluguel já foi iniciado no Pagamento — lemos a porta de lá (fonte única de verdade).
    const active = this.rental.getActiveRental();
    if (!active) {
      // Acesso direto à rota sem aluguel iniciado — não há porta para retirar.
      this.router.navigateByUrl('/tabs/home');
      return;
    }

    this.stationCode = active.stationCode;
  }

  goBack(): void {
    this.location.back();
  }

  continuar(): void {
    this.router.navigateByUrl('/tabs/cadeira-liberada');
  }
}
