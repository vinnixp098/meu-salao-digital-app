import { IServicoItem } from "@/core/models/interfaces/IAtendimento";
import { IResponse } from "../user/checkEmailService";
import { api } from "@/core/config/appConfig";


export async function associarServicoService(
    servico: IServicoItem
): Promise<IResponse> {

    const payload = {
        atendimentoId: servico.atendimentoId,
                servicoId: servico.servicoId,
                servicoDescricao: servico.servicoDescricao,
                valorTotal: servico.valorTotal,
                empresaId: servico.empresaId,
                usuarioId: servico.usuarioId,
                usuarioNome: servico.usuarioNome
    };

    console.log("payload:", payload);

    console.log(`
curl -X POST '${api.defaults.baseURL}/atendimento-servico/cadastrar' \\
-H 'Content-Type: application/json' \\
-d '${JSON.stringify(payload)}'
`);

    try {
        const response = await api.post(
            '/atendimento-servico/cadastrar',
            {
                atendimentoId: servico.atendimentoId,
                servicoId: servico.servicoId,
                servicoDescricao: servico.servicoDescricao,
                valorTotal: servico.valorTotal,
                empresaId: servico.empresaId,
                usuarioId: servico.usuarioId,
                usuarioNome: servico.usuarioNome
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