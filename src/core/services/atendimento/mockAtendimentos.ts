import { IAtendimento } from '../../models/interfaces/IAtendimento';

function today(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}

export const mockAtendimentos: IAtendimento[] = [
  {
    id: '1',
    cliente: 'Fernanda Costa',
    itens: [{ servico: { nome: 'Corte + Escova', valor: 120 }, profissional: 'Amanda Silva' }],
    data: today(),
    horario: '09:00',
    status: 'Em andamento',
  },
  {
    id: '2',
    cliente: 'Juliana Mendes',
    itens: [{ servico: { nome: 'Coloração', valor: 250 }, profissional: 'Carla Souza' }],
    data: today(),
    horario: '10:30',
    status: 'Agendado',
  },
  {
    id: '3',
    cliente: 'Patrícia Lima',
    itens: [
      { servico: { nome: 'Manicure + Pedicure', valor: 80 }, profissional: 'Amanda Silva' },
      { servico: { nome: 'Sobrancelha + Cílios', valor: 90 }, profissional: 'Bianca Torres' },
    ],
    data: today(),
    horario: '11:00',
    status: 'Finalizado',
  },
  {
    id: '4',
    cliente: 'Roberta Alves',
    itens: [{ servico: { nome: 'Hidratação', valor: 150 }, profissional: 'Bianca Torres' }],
    data: today(),
    horario: '13:00',
    status: 'Cancelado',
  },
  {
    id: '5',
    cliente: 'Camila Rocha',
    itens: [{ servico: { nome: 'Progressiva', valor: 320 }, profissional: 'Carla Souza' }],
    data: today(),
    horario: '14:00',
    status: 'Agendado',
  },
  {
    id: '6',
    cliente: 'Larissa Ferreira',
    itens: [
      { servico: { nome: 'Sobrancelha + Cílios', valor: 90 }, profissional: 'Bianca Torres' },
      { servico: { nome: 'Manicure + Pedicure', valor: 80 }, profissional: 'Amanda Silva' },
    ],
    data: today(-1),
    horario: '15:30',
    status: 'Finalizado',
  },
  {
    id: '7',
    cliente: 'Mariana Oliveira',
    itens: [{ servico: { nome: 'Corte Feminino', valor: 70 }, profissional: 'Amanda Silva' }],
    data: today(-1),
    horario: '16:00',
    status: 'Em andamento',
  },
  {
    id: '8',
    cliente: 'Tatiane Barbosa',
    itens: [{ servico: { nome: 'Botox Capilar', valor: 280 }, profissional: 'Carla Souza' }],
    data: today(-2),
    horario: '17:00',
    status: 'Agendado',
  },
];
