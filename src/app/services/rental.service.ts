import { Injectable } from '@angular/core';

export interface ActiveRental {
  stationCode: string;
  /** ISO 8601 */
  startedAt: string;
}

export interface RentalHistoryEntry {
  stationCode: string;
  /** ISO 8601 */
  startedAt: string;
  /** ISO 8601 */
  endedAt: string;
  /** Valor final cobrado, em reais (0 = gratuito). */
  value: number;
}

const RENTAL_KEY = 'spot_active_rental';
const HISTORY_KEY = 'spot_rental_history';

/**
 * Controla o aluguel ativo (retirada/devolução de cadeira) e o histórico de
 * usos concluídos, usando localStorage.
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

  /** Encerra o aluguel ativo e arquiva o uso concluído no histórico. */
  endRental(finalValue: number): void {
    const active = this.getActiveRental();
    if (active) {
      const entry: RentalHistoryEntry = {
        stationCode: active.stationCode,
        startedAt: active.startedAt,
        endedAt: new Date().toISOString(),
        value: finalValue,
      };
      const history = this.getHistory();
      history.unshift(entry);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    }

    localStorage.removeItem(RENTAL_KEY);
  }

  /** Histórico de usos concluídos, do mais recente para o mais antigo. */
  getHistory(): RentalHistoryEntry[] {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? (JSON.parse(raw) as RentalHistoryEntry[]) : [];
  }
}
