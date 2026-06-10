import { api } from '@/core/config/appConfig';
import { IServico } from '@/core/models/interfaces/IAtendimento';
import { IResponse } from '../user/checkEmailService';

export async function cadastrarServicoService(
    servico: IServico,
    empresaId: any
): Promise<IResponse> {

    console.log("servico a ser cadastrado: ", servico)

    try {
        const response = await api.post(
            '/servico/cadastrar',
            {
                descricao: servico.descricao,
                valor: servico.valor,
                valor_promocao: servico.valor_promocao,
                empresa_id: empresaId,
                promocao_ativo: servico.promocao_ativo,
            }
        );

        if (response.status !== 200) {
            console.log("Erro ao fazer login!");
            return {
                message: "Falha ao cadastrar serviço.",
                status: "error"
            }
        }

        return {
            message: "Serviço cadastrado com sucesso!",
            status: "success"
        }
    } catch (error: any) {
        console.log(
            error?.response?.data?.mensagem ||
            error?.message ||
            'Erro ao realizar login'
        );
        return {
            message: "Falha na comunicação com o servidor.",
            status: "error"
        }
    }
}