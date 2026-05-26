import { api } from '@/core/config/appConfig';

export interface LoginResponse {
  logado: boolean;
  mensagem: string;
  usuario: string;
  email: string;
  perfil: string;
  empresaId: number;
  empresaName: string;
}

export async function loginService(
  email: string,
  password: string
): Promise<LoginResponse> {
  try {
    const response = await api.post<LoginResponse>(
      '/usuario/login',
      {
        email,
        senha: password,
      }
    );

    const data = response.data;

    if (!data) {
      throw new Error("Erro ao fazer login!");
    }

    return data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.mensagem ||
      error?.message ||
      'Erro ao realizar login'
    );
  }
}