/**
 * Regras de precificação do aluguel (valores mockados para o protótipo).
 * Substitua por dados vindos do backend quando a API estiver disponível.
 */
export const RENTAL_MAX_VALUE = 12; // R$ — teto cobrado no dia

/** Caução (pré-autorização) reservada no cartão ao iniciar um aluguel. */
export const RENTAL_DEPOSIT_VALUE = 200; // R$

export interface RentalPricingTier {
  label: string;
  value: string;
  highlight?: boolean;
}

/**
 * Tabela de preços por faixa de tempo — fonte única de verdade tanto para o
 * texto exibido (Perguntas frequentes, tela de Pagamento) quanto para o
 * valor realmente cobrado (calculateRentalValue/getRentalPricingTier), para
 * nunca divergir entre o que é anunciado e o que é cobrado.
 */
export const RENTAL_PRICING_TABLE: RentalPricingTier[] = [
  { label: 'Até 1 hora', value: 'Grátis', highlight: true },
  { label: 'Até 2 horas', value: 'R$ 6,00' },
  { label: 'Até 3 horas', value: 'R$ 8,00' },
  { label: 'Até 4 horas', value: 'R$ 10,00' },
  { label: 'Acima de 4 horas', value: 'R$ 12,00' },
];

const RENTAL_PRICING_TIER_VALUES = [0, 6, 8, 10, 12];

/** Índice (0 a 4) da faixa de `RENTAL_PRICING_TABLE` correspondente ao tempo decorrido. */
function pricingTierIndex(elapsedMs: number): number {
  const hours = elapsedMs / 3_600_000;
  if (hours <= 1) return 0;
  if (hours <= 2) return 1;
  if (hours <= 3) return 2;
  if (hours <= 4) return 3;
  return 4;
}

/** Faixa de preço aplicada para um tempo de uso decorrido, ex.: "Até 1 hora" / "Grátis". */
export function getRentalPricingTier(elapsedMs: number): RentalPricingTier {
  return RENTAL_PRICING_TABLE[pricingTierIndex(elapsedMs)];
}

/** Valor cobrado (em reais) para um tempo de uso decorrido, seguindo a mesma tabela de faixas. */
export function calculateRentalValue(elapsedMs: number): number {
  return RENTAL_PRICING_TIER_VALUES[pricingTierIndex(elapsedMs)];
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

/** Formata milissegundos decorridos de forma curta e legível, ex.: "0h 03min". */
export function formatDurationShort(elapsedMs: number): string {
  const totalMinutes = Math.max(0, Math.round(elapsedMs / 60_000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${minutes.toString().padStart(2, '0')}min`;
}
