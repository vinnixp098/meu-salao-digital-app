import { api } from "@/core/config/appConfig";
import { IResponse } from "../user/checkEmailService";

export async function changeStatusService(
    atendimentoId?: number,
    status?: string

): Promise<IResponse> {

    console.log("atendimentoId: ", atendimentoId)
    console.log("status: ", status)
    try {
        const response = await api.put(
            '/atendimento/alterar-status',
            null,
            {
                params: {
                    atendimentoId,
                    status,
                },
            }
        );

        console.log("responseData: ", response.data)


        if (response.status !== 200) {
            return {
                message: 'Falha ao alterar status.',
                status: 'error',
                // data: response.data,
            };
        }

        return {
            message: 'Status alterado com sucesso!',
            status: 'success'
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