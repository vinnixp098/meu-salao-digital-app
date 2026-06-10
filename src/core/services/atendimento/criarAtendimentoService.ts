import { api } from '@/core/config/appConfig';
import { IAtendimento } from '@/core/models/interfaces/IAtendimento';
import { IResponse } from '../user/checkEmailService';

export async function criarAtendimentoService(
    atendimento: IAtendimento,
    empresaId: any
): Promise<IResponse> {

    try {
        const response = await api.post(
            '/atendimento/cadastrar',
            {
                cliente: atendimento.cliente,
                empresaId,
                status: atendimento.status,
                data_agendamento: atendimento.dataAgendamento,
                valor_total: atendimento.valorTotal
            }
        );

        const data = response.data;

        if (!data) {
            console.log("Erro ao criar atendimento.");
            return {
                message: 'Falha ao criar atendimento.',
                status: 'error'
            };
        }

        return {
            message: 'Atendimento criado com sucesso!',
            status: 'success',
            data: response.data,
        };
    } catch (error: any) {
        console.log(
            error?.response?.data?.mensagem ||
            error?.message ||
            'Erro ao realizar login'
        );
        return {
            message: 'Falha ao criar atendimento.',
            status: 'error'
        };
    }
}