import { api } from '@/core/config/appConfig';

export interface UserPreRegistro {
  id: number;
  nome: string;
  email: string;
  enterpriseId: number;
  functionEnterprise: string;
}

export type StatusType =
  | 'pending'
  | 'error'
  | 'success'
  | 'information';

export interface IResponse {
  message: string;
  status: StatusType;
  data?:any;
}


export async function checkPreRegisterEmailService(
  email: string
): Promise<IResponse> {
  try {
    const response = await api.get<UserPreRegistro>(
      'usuario-pre-registro/buscar',
      {
        params: { email },
      }
    );
    if (!response.data) {
      return{
        message: 'Email não encontrado na base de dados.',
      status: 'error',
      }
    }


    return {
      message: 'Email encontrado na base de dados',
      status: 'success',
      data: response.data,
    };
  } catch (error: any) {
    console.log(error?.response?.data || error.message);

    return {
      message:
        error?.response?.data?.message ||
        'Email não encontrado na base de dados',
      status: 'error',
    };
  }
}