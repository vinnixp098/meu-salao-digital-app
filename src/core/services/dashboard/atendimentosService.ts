import { api } from "@/core/config/appConfig";
import { IResponse } from "../user/checkEmailService";

export async function buscaUltimosAtendimentosService(
  empresa: any,
  status: string | null,
  dataInicio: string | null,
  dataFim: string | null
): Promise<IResponse> {
  try {

    const params = new URLSearchParams({
      empresaId: String(empresa),
      ...(status ? { status } : {}),
      ...(dataInicio ? { dataInicio } : {}),
      ...(dataFim ? { dataFim } : {}),
    });

    console.log(`
    curl -X GET '${api.defaults.baseURL}/atendimento/buscar?${params.toString()}' \\
    -H 'Content-Type: application/json'
    `);
    
    const response = await api.get(
      'atendimento/buscar',
      {
        params: { empresaId: empresa, status, dataInicio, dataFim },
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