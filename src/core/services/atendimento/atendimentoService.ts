import { IAtendimento, IAtendimentoItem, AtendimentoStatus } from '../../models/interfaces/IAtendimento';
import { mockAtendimentos } from './mockAtendimentos';

let atendimentos: IAtendimento[] = [...mockAtendimentos];

export async function getAtendimentos(): Promise<IAtendimento[]> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return [...atendimentos];
}

export async function updateAtendimentoStatus(id: string, status: AtendimentoStatus): Promise<IAtendimento> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const index = atendimentos.findIndex((a) => a.id === id);
  if (index === -1) throw new Error('Atendimento não encontrado.');
  atendimentos[index] = { ...atendimentos[index], status };
  return atendimentos[index];
}

export async function addItem(id: string, item: IAtendimentoItem): Promise<IAtendimento> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const index = atendimentos.findIndex((a) => a.id === id);
  if (index === -1) throw new Error('Atendimento não encontrado.');
  atendimentos[index] = { ...atendimentos[index], itens: [...atendimentos[index].itens, item] };
  return atendimentos[index];
}

export async function removeItem(id: string, nomeServico: string): Promise<IAtendimento> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const index = atendimentos.findIndex((a) => a.id === id);
  if (index === -1) throw new Error('Atendimento não encontrado.');
  atendimentos[index] = {
    ...atendimentos[index],
    itens: atendimentos[index].itens.filter((i) => i.servico.nome !== nomeServico),
  };
  return atendimentos[index];
}

export type NovoAtendimento = Omit<IAtendimento, 'id'>;

export async function createAtendimento(data: NovoAtendimento): Promise<IAtendimento> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const novo: IAtendimento = { ...data, id: String(Date.now()) };
  atendimentos = [novo, ...atendimentos];
  return novo;
}

export async function updateItem(id: string, nomeServico: string, item: IAtendimentoItem): Promise<IAtendimento> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const index = atendimentos.findIndex((a) => a.id === id);
  if (index === -1) throw new Error('Atendimento não encontrado.');
  atendimentos[index] = {
    ...atendimentos[index],
    itens: atendimentos[index].itens.map((i) => i.servico.nome === nomeServico ? item : i),
  };
  return atendimentos[index];
}
