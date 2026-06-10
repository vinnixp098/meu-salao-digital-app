import { api } from "@/core/config/appConfig";
import { IResponse } from "../user/checkEmailService";

export async function removeServicoService(
    id: any
): Promise<IResponse> {
    try {
        const response = await api.put(
            '/atendimento-servico/remover-servico',
            null,
            {
                params: {
                    id
                },
            }
        );

        console.log("responseData: ", response.data)


        if (response.status !== 200) {
            return {
                message: 'Falha ao remover serviço.',
                status: 'error',
                // data: response.data,
            };
        }

        return {
            message: 'Serviço removido com sucesso!',
            status: 'success'
        };
    } catch (error: any) {
        console.log(error?.response?.data || error.message);

        return {
            message:
                error?.response?.data?.message ||
                'Falha ao remover serviço.',
            status: 'error',
        };
    }
}