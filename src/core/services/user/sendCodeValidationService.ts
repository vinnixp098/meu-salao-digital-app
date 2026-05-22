import { api } from "@/core/config/appConfig";

export async function sendCodeValidationService(
  email: string
) {
  try {
    const { data } = await api.post(`usuario/enviar-codigo`,
      {
        email

      })

    if (!data) {
      throw new Error("Email não encontrado na base de dados");
    }

    return data;
  } catch (error: any) {
    console.log(error);

  }
}