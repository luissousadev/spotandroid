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
  // Link canônico do pin exato da Guarderia Surf Club (CID do Google Maps),
  // resolvido a partir de https://share.google/T5RfxSzwFXENDKABq — aponta
  // sempre para o mesmo local, sem depender de geocodificação por texto.
  mapsUrl: 'https://www.google.com/maps?cid=14507874538340959272',
  open: true,
  code: 'SPOT-A07',
};

export const TOTAL_CHAIRS = 10;
