import { api } from "@/core/config/appConfig";
import { UserPreRegistro } from "./checkEmailService";

export async function savePasswordService(
  usuario: UserPreRegistro | null,
  senha: string
) {
  try {
    const response = await api.post(`usuario/validar-codigo`,
      {
        nome: usuario?.nome,
        email: usuario?.email,
        senha: senha,
        perfil: usuario?.functionEnterprise,
        empresa_id: usuario?.enterpriseId
      })

    if (!response.data) {
      throw new Error("Erro ao validar código");
    }

    return response.status;
  } catch (error: any) {
    console.log(error);

  }
}