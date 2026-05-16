export type AtendimentoStatus = 'Em andamento' | 'Agendado' | 'Finalizado' | 'Cancelado';

export interface IServicoItem {
  nome: string;
  valor: number;
}

export interface IAtendimentoItem {
  servico: IServicoItem;
  profissional: string;
}

export interface IAtendimento {
  id: string;
  cliente: string;
  itens: IAtendimentoItem[];
  data: string;
  horario: string;
  status: AtendimentoStatus;
}

export interface IAtendimentoState {
  list: IAtendimento[];
  loading: boolean;
  error: string | null;
}
