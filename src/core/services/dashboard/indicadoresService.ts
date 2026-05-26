import { api } from "@/core/config/appConfig";
import { IResponse } from "../user/checkEmailService";

export async function buscaIndicadoresService(
  empresa: any,
  tipoTempo: any
): Promise<IResponse> {
  try {
    const response = await api.get(
      'atendimento/buscar-totalizador',
      {
        params: { empresaId: empresa, tipoTempo },
      }
    );

    return {
      message: 'Totalizadores encontrados com sucesso!',
      status: 'success',
      data: response.data,
    };
  } catch (error: any) {
    console.log(error?.response?.data || error.message);

    return {
      message:
        error?.response?.data?.message ||
        'Não foi possível buscar os totalizadores',
      status: 'error',
    };
  }
}