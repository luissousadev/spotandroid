/**
 * Regras de precificação do aluguel (valores mockados para o protótipo).
 * Substitua por dados vindos do backend quando a API estiver disponível.
 */
export const RENTAL_HOURLY_RATE = 4; // R$ por hora
export const RENTAL_MAX_VALUE = 12; // R$ — teto cobrado no dia

/** Caução (pré-autorização) reservada no cartão ao iniciar um aluguel. */
export const RENTAL_DEPOSIT_VALUE = 200; // R$

export interface RentalPricingTier {
  label: string;
  value: string;
  highlight?: boolean;
}

/** Tabela de preços exibida ao usuário (Perguntas frequentes, tela de Pagamento etc.). */
export const RENTAL_PRICING_TABLE: RentalPricingTier[] = [
  { label: 'Até 1 hora', value: 'Grátis', highlight: true },
  { label: 'Até 2 horas', value: 'R$ 6,00' },
  { label: 'Até 3 horas', value: 'R$ 8,00' },
  { label: 'Até 4 horas', value: 'R$ 10,00' },
  { label: 'Acima de 4 horas', value: 'R$ 12,00' },
];

export function calculateRentalValue(elapsedMs: number): number {
  const hours = elapsedMs / 3_600_000;
  return Math.min(hours * RENTAL_HOURLY_RATE, RENTAL_MAX_VALUE);
}

export function formatCurrencyBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

/** Formata milissegundos decorridos como HH:MM:SS. */
export function formatElapsed(elapsedMs: number): string {
  const totalSeconds = Math.max(0, Math.floor(elapsedMs / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n: number) => n.toString().padStart(2, '0');
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}
