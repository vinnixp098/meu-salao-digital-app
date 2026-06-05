import { AtendimentoStatus } from "@/core/models/interfaces/IAtendimento";

export const returnStatus = (status: AtendimentoStatus) => {
  switch (status) {
    case 'EM_ANDAMENTO':
      return 'Em andamento';
    case 'AGENDADO':
      return 'Agendado';
    case 'CANCELADO':
      return 'Cancelado';
    default:
      return 'Finalizado';
  }
};