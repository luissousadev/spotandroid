/** Formata uma data ISO 8601 completa (com hora) como dd/mm/aaaa. */
export function formatDateBR(iso: string): string {
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

/** Formata uma data ISO 8601 completa (com hora) como HH:mm. */
export function formatTimeBR(iso: string): string {
  return new Date(iso).toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
}
