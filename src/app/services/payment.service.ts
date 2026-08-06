import { Injectable } from '@angular/core';

export interface SavedCard {
  id: string;
  brand: 'Visa' | 'Mastercard' | 'Amex' | 'Elo';
  last4: string;
  /** Mês de expiração, 2 dígitos (ex.: "12"). */
  expiryMonth: string;
  /** Ano de expiração, 2 dígitos (ex.: "28"). */
  expiryYear: string;
  isDefault: boolean;
}

const CARDS_KEY = 'spot_payment_cards';

/** Selo curto exibido no chip da bandeira (sem depender de logos/imagens externas). */
const BRAND_LABELS: Record<SavedCard['brand'], string> = {
  Visa: 'VISA',
  Mastercard: 'MC',
  Amex: 'AMEX',
  Elo: 'ELO',
};

export function getCardBrandLabel(brand: SavedCard['brand']): string {
  return BRAND_LABELS[brand] ?? brand.toUpperCase();
}

/**
 * Cartões de pagamento salvos, usando localStorage.
 *
 * ⚠️ Protótipo sem backend/Stripe real: os dados aqui são só de exibição
 * (nenhum número de cartão de verdade trafega ou é armazenado). Quando houver
 * integração real, isso deve vir da API que fala com a Stripe.
 */
@Injectable({ providedIn: 'root' })
export class PaymentService {
  getCards(): SavedCard[] {
    const raw = localStorage.getItem(CARDS_KEY);
    if (raw) {
      return JSON.parse(raw) as SavedCard[];
    }

    // Semeia um cartão de exemplo na primeira visita, para refletir o fluxo real
    // (usuário com cartão já cadastrado) enquanto o cadastro de cartão não existe.
    const seeded: SavedCard[] = [
      { id: 'card_demo', brand: 'Visa', last4: '4242', expiryMonth: '12', expiryYear: '28', isDefault: true },
    ];
    localStorage.setItem(CARDS_KEY, JSON.stringify(seeded));
    return seeded;
  }
}
