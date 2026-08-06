export interface CountryOption {
  name: string;
  flag: string;
  /** Código ISO 3166-1 alfa-2 (minúsculo) usado para montar o caminho do ícone em assets/flags/{code}.svg. */
  code: string;
  dial: string;
}

/**
 * Lista curta de países para os seletores de Nacionalidade e código de
 * Telefone. Cobre os países mais comuns para os usuários do app; amplie
 * livremente conforme a necessidade do negócio.
 *
 * `flag` (emoji) fica como alternativa textual/acessível; a UI usa o ícone
 * SVG em assets/flags/{code}.svg para garantir a bandeira colorida em
 * qualquer plataforma, já que a renderização de emoji de bandeira varia
 * bastante entre sistemas operacionais e navegadores.
 */
export const COUNTRIES: CountryOption[] = [
  { name: 'Brasil', flag: '🇧🇷', code: 'br', dial: '+55' },
  { name: 'Portugal', flag: '🇵🇹', code: 'pt', dial: '+351' },
  { name: 'Estados Unidos', flag: '🇺🇸', code: 'us', dial: '+1' },
  { name: 'Argentina', flag: '🇦🇷', code: 'ar', dial: '+54' },
  { name: 'Espanha', flag: '🇪🇸', code: 'es', dial: '+34' },
  { name: 'Itália', flag: '🇮🇹', code: 'it', dial: '+39' },
];

export const DEFAULT_COUNTRY = COUNTRIES[0];
