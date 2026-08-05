import { Injectable } from '@angular/core';

export interface ActiveRental {
  stationCode: string;
  /** ISO 8601 */
  startedAt: string;
}

const RENTAL_KEY = 'spot_active_rental';

/**
 * Controla o aluguel ativo (retirada/devolução de cadeira) usando localStorage.
 *
 * ⚠️ Protótipo sem backend: em produção isso deve vir de uma API que valida a
 * retirada real na estação (ex.: leitura do QR Code) e cobra o cartão do usuário.
 */
@Injectable({ providedIn: 'root' })
export class RentalService {
  getActiveRental(): ActiveRental | null {
    const raw = localStorage.getItem(RENTAL_KEY);
    return raw ? (JSON.parse(raw) as ActiveRental) : null;
  }

  startRental(stationCode: string): ActiveRental {
    const rental: ActiveRental = { stationCode, startedAt: new Date().toISOString() };
    localStorage.setItem(RENTAL_KEY, JSON.stringify(rental));
    return rental;
  }

  endRental(): void {
    localStorage.removeItem(RENTAL_KEY);
  }
}
