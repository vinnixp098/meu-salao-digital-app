import { api } from '@/core/config/appConfig';
import { IServico } from '@/core/models/interfaces/IAtendimento';
import { IResponse } from '../user/checkEmailService';

export async function editarServicoService(
    servico: IServico,
    empresaId: any
): Promise<IResponse> {

    console.log("servico a ser editado: ", servico)

    try {
        const response = await api.put(
            '/servico/editar',
            {
                id: servico.id,
                descricao: servico.descricao,
                ativo: servico.ativo,
                valor: servico.valor,
                valor_promocao: servico.valor_promocao,
                empresa_id: empresaId,
                promocao_ativo: servico.promocao_ativo,
            }
        );

        if (response.status !== 200) {
            console.log("Erro ao fazer edição!");
            return {
                message: "Falha ao editar serviço.",
                status: "error"
            }
        }

        return {
            message: "Serviço editado com sucesso!",
            status: "success"
        }
    } catch (error: any) {
        console.log(
            error?.response?.data?.mensagem ||
            error?.message ||
            'Erro ao realizar edição'
        );
        return {
            message: "Falha na comunicação com o servidor.",
            status: "error"
        }
    }
}