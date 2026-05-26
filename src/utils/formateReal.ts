export const formatarReais = (
  valor: number | string | null | undefined
): string => {
  if (valor === null || valor === undefined || valor === "") {
    return "R$ 0,00";
  }

  const numero = Number(valor);

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(numero);
};