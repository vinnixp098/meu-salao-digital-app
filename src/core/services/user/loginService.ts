import axios from 'axios';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  logado: boolean;
  mensagem: string;
  usuario: string;
  email: string;
  perfil: string;
  empresaId: number;
  empresaName: string;
}

const api = axios.create({
  baseURL: 'http://192.168.1.10:8080/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function loginService(
  credentials: LoginCredentials
): Promise<LoginResponse> {
  try {
    const { data } = await api.post<LoginResponse>(
      '/usuario/login',
      {
        email: credentials.email,
        senha: credentials.password,
      }
    );

    if (!data.logado) {
      throw new Error(data.mensagem);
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