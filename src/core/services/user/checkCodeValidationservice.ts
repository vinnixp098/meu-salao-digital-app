import { api } from "@/core/config/appConfig";

export async function checkCodeValidationservice(
  email: any,
  codigo: string
) {
  try {
    const response = await api.post(`usuario/validar-codigo`,
      {
        email,
        codigo

      })

    if (!response.data) {
      throw new Error("Erro ao validar código");
    }

    return response.status;
  } catch (error: any) {
    console.log(error);

  }
}