import { api } from "@/core/config/appConfig";
import { IResponse } from "../user/checkEmailService";

export async function listUsersService(
  empresaId: any,

): Promise<IResponse> {
  try {
    const response = await api.get(
      'usuario/buscar-todos',
      {
        params: { empresaId },
      }
    );

    return {
      message: 'Usuários encontrados com sucesso!',
      status: 'success',
      data: response.data,
    };
  } catch (error: any) {
    console.log(error?.response?.data || error.message);

    return {
      message:
        error?.response?.data?.message ||
        'Não foi possível buscar os usuários dessa empres',
      status: 'error',
    };
  }
}