import { api } from "@/core/config/appConfig";
import { IResponse } from "../user/checkEmailService";

export async function buscarServicosService(
  empresa: any,
  atendimentoId: any,

): Promise<IResponse> {
  try {
    const response = await api.get(
      'atendimento-servico/buscar',
      {
        params: { empresaId: empresa, atendimentoId},
      }
    );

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
        'Não foi possível buscar os Serviços',
      status: 'error',
    };
  }
}