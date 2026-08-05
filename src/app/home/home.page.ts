import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { AuthService } from '../services/auth.service';
import { ActiveRental, RentalService } from '../services/rental.service';
import { calculateRentalValue, formatCurrencyBRL, formatElapsed, RENTAL_MAX_VALUE } from '../shared/pricing';

interface Station {
  name: string;
  neighborhood: string;
  city: string;
  address: string;
  mapsUrl: string;
  open: boolean;
  code: string;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit, OnDestroy {
  /** Nome de exibição — este protótipo não exige login para ver a Home. */
  displayName = 'João';

  readonly station: Station = {
    name: 'Guarderia Surf Club',
    neighborhood: 'Copacabana',
    city: 'Rio de Janeiro',
    address: 'Rua Francisco Otaviano, 42',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('Rua Francisco Otaviano, 42, Copacabana, Rio de Janeiro'),
    open: true,
    code: 'SPOT-A07',
  };

  readonly totalChairs = 10;

  activeRental: ActiveRental | null = null;
  elapsedLabel = '00:00:00';
  currentValue = 0;

  private timerId?: ReturnType<typeof setInterval>;

  constructor(
    private readonly auth: AuthService,
    private readonly rental: RentalService,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    const user = this.auth.getCurrentUser();
    if (user?.nome) {
      this.displayName = user.nome.split(' ')[0];
    }

    this.refreshRentalState();
  }

  /** Ionic mantém a página viva na pilha — reavalia o aluguel ao voltar de outra tela. */
  ionViewWillEnter(): void {
    this.refreshRentalState();
  }

  ngOnDestroy(): void {
    this.stopTicking();
  }

  get availableChairs(): number {
    return this.activeRental ? this.totalChairs - 1 : this.totalChairs;
  }

  get isMaxReached(): boolean {
    return this.currentValue >= RENTAL_MAX_VALUE;
  }

  get currentValueLabel(): string {
    return formatCurrencyBRL(this.currentValue);
  }

  get maxValueLabel(): string {
    return formatCurrencyBRL(RENTAL_MAX_VALUE);
  }

  retirarCadeira(): void {
    this.router.navigate(['/tabs/retirar-cadeira'], {
      queryParams: { estacao: this.station.code },
    });
  }

  devolverCadeira(): void {
    this.rental.endRental();
    this.stopTicking();
    this.activeRental = null;
    this.currentValue = 0;
    this.elapsedLabel = '00:00:00';
  }

  private refreshRentalState(): void {
    this.activeRental = this.rental.getActiveRental();
    if (this.activeRental) {
      this.startTicking();
    } else {
      this.stopTicking();
    }
  }

  private startTicking(): void {
    this.stopTicking();
    this.tick();
    this.timerId = setInterval(() => this.tick(), 1000);
  }

  private stopTicking(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = undefined;
    }
  }

  private tick(): void {
    if (!this.activeRental) {
      return;
    }
    const elapsedMs = Date.now() - new Date(this.activeRental.startedAt).getTime();
    this.elapsedLabel = formatElapsed(elapsedMs);
    this.currentValue = calculateRentalValue(elapsedMs);
  }
}
