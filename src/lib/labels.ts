/** Nome desconhecido permanece null nos dados; o rótulo é apenas uma indicação de pendência. */
export function entityName(entity: { name: { default: string | null }; type?: string }): string {
  return (
    entity.name.default ??
    (entity.type === 'resort' ? 'Resort · nome a registrar' : 'Hospedagem · nome a registrar')
  );
}

/** Uma escolha de passeio na mesma base não deixa a cidade do dia em aberto. */
export function hasAlternativeDestinations(
  cityId: string,
  alternative?: { options: { cityIds: string[] }[] },
): boolean {
  return alternative?.options.some((option) => option.cityIds.some((id) => id !== cityId)) ?? false;
}
