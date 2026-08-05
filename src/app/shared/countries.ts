export interface CountryOption {
  name: string;
  flag: string;
  dial: string;
}

/**
 * Lista curta de países para os seletores de Nacionalidade e código de
 * Telefone. Cobre os países mais comuns para os usuários do app; amplie
 * livremente conforme a necessidade do negócio.
 */
export const COUNTRIES: CountryOption[] = [
  { name: 'Brasil', flag: '🇧🇷', dial: '+55' },
  { name: 'Portugal', flag: '🇵🇹', dial: '+351' },
  { name: 'Estados Unidos', flag: '🇺🇸', dial: '+1' },
  { name: 'Argentina', flag: '🇦🇷', dial: '+54' },
  { name: 'Espanha', flag: '🇪🇸', dial: '+34' },
  { name: 'Itália', flag: '🇮🇹', dial: '+39' },
];

export const DEFAULT_COUNTRY = COUNTRIES[0];
