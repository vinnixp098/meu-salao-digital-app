import { api } from "@/core/config/appConfig";
import { IResponse } from "../user/checkEmailService";

export async function changeStatusService(
    atendimentoId: any,
    status: string

): Promise<IResponse> {

    console.log("atendimentoId: ", atendimentoId)
    console.log("status: ", status)
    try {
        const response = await api.put(
            'atendimento/alterar-status',
            {
                params: { atendimentoId, status },
            }
        );

        if (response.status !== 200) {
            return {
                message: 'Falha ao alterar status.',
                status: 'error',
                // data: response.data,
            };
        }

        return {
            message: 'Serviços encontrados com sucesso!',
            status: 'success',
            data: response.data,
        };
    } catch (error: any) {
        console.log(error?.response?.data || error.message);

        return {
            message:
                error?.response?.data?.message ||
                'Falha ao alterar status.',
            status: 'error',
        };
    }
}