import { api } from '@/core/config/appConfig';
import { LoginResponse } from './loginService';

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
  data?: any | LoginResponse;
}


export async function checkEmailService(
  email: string
): Promise<IResponse> {
  try {
    const response = await api.get(
      'usuario/buscar-todos',
      {
        params: { email },
      }
    );

    console.log("responseee: ", response.data)

    if (response.data.length == 0) {
      return {
        message: 'Email não encontrado. Utilize um email cadastrado.',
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