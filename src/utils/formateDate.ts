export const formatarData = (data: string | Date): string => {
  if (!data) return "";

  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
  }).format(new Date(data));
};

export const formatarDataHora = (data: string | Date | undefined): string => {
  if (!data) return "";

  const date = new Date(data);

  const dataFormatada = new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);

  const horaFormatada = new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);

  return `${dataFormatada} às ${horaFormatada}`;
};