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
      console.log("Erro ao fazer login!");
      return {
        logado: false,
        email: '',
        mensagem: 'Usuário ou senha inválidos.',
        perfil: '',
        usuario: '',
        empresaId: 0,
        empresaName: '',
      }
    }

    return {
      email: data.email,
      logado: true,
      mensagem: data.mensagem,
      perfil: data.perfil,
      usuario: data.usuario,
      empresaId: data.empresaId,
      empresaName: data.empresaName
    };
  } catch (error: any) {
    console.log(
      error?.response?.data?.mensagem ||
      error?.message ||
      'Erro ao realizar login'
    );
    return {
      logado: false,
      email: '',
      mensagem: 'Usuário ou senha inválidos.',
      perfil: '',
      usuario: '',
      empresaId: 0,
      empresaName: '',
    }
  }
}