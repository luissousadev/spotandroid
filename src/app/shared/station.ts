export interface Station {
  name: string;
  neighborhood: string;
  city: string;
  address: string;
  mapsUrl: string;
  open: boolean;
  code: string;
}

/**
 * Estação SPOT mockada para o protótipo — o app hoje só opera com uma única
 * estação. Quando houver backend/multi-estação, isso deve vir de uma API.
 */
export const STATION: Station = {
  name: 'Guarderia Surf Club',
  neighborhood: 'Copacabana',
  city: 'Rio de Janeiro',
  address: 'Rua Francisco Otaviano, 42',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Rua Francisco Otaviano, 42, Copacabana, Rio de Janeiro'),
  open: true,
  code: 'SPOT-A07',
};

export const TOTAL_CHAIRS = 10;
