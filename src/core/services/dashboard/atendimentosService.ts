import { api } from "@/core/config/appConfig";
import { IResponse } from "../user/checkEmailService";

export async function buscaUltimosAtendimentosService(
  empresa: any,
  status: string | null
): Promise<IResponse> {
  try {
    const response = await api.get(
      'atendimento/buscar',
      {
        params: { empresaId: empresa, status },
      }
    );

    return {
      message: 'Atendimentos encontrados com sucesso!',
      status: 'success',
      data: response.data,
    };
  } catch (error: any) {
    console.log(error?.response?.data || error.message);

    return {
      message:
        error?.response?.data?.message ||
        'Não foi possível buscar os atendimentos',
      status: 'error',
    };
  }
}