export type AtendimentoStatus = 'EM_ANDAMENTO' | 'AGENDADO' | 'FINALIZADO' | 'CANCELADO';

export interface IServicoItem {
  id?: number;
  atendimentoId?: number;
  empresaId?: number;
  servicoId?: number;
  usuarioId: number;
  servicoDescricao: string;
  usuarioNome: string;
  valorTotal: number;
}

export interface IServico {
  id?: number,
  descricao: string,
  valor: number,
  valor_promocao: number,
  ativo: boolean,
  empresaId?: number,
  promocao_ativo: boolean
}

export interface IAtendimento {
  id?: number;
  cliente: string;
  servicos: IServicoItem[];
  dataCriacao?: string;
  dataAgendamento: string;
  valorTotal: number;
  status: AtendimentoStatus;
}

export interface IAtendimentoState {
  list: IAtendimento[];
  loading: boolean;
  error: string | null;
}
