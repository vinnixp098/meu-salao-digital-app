import { api } from '@/core/config/appConfig';


export type StatusType =
  | 'pending'
  | 'error'
  | 'success'
  | 'information';

export interface IResponse {
  message: string;
  status: StatusType;
  data?: any;
}

export async function deletarServicoService(
  id: number
): Promise<IResponse> {
  try {
    const response = await api.delete(
      'servico/deletar',
      {
        params: { servicoId: id },
      }
    );

    console.log("responseee: ", response.data)

    if (response.data.length == 0) {
      return {
        message: 'Falha ao deletar serviço.',
        status: 'error',
      }
    }

    return {
      message: 'Serviço deletado com sucesso!',
      status: 'success',
      data: response.data,
    };
  } catch (error: any) {
    console.log(error?.response?.data || error.message);

    return {
      message:
        error?.response?.data?.message ||
        'Falha na comunicação com o servidor.',
      status: 'error',
    };
  }
}