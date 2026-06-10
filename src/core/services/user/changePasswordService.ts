import { api } from "@/core/config/appConfig";
import { IResponse } from "./checkEmailService";

export async function changePasswordService(
    email: string,
    senha: string
): Promise<IResponse> {
    try {
        const response = await api.put(`usuario/alterar-senha`,
            {
                email,
                senha
            })

        if (!response.data) {
            return {
                message: "Falha ao alterar senha.",
                status: "error"
            }
        }

        return {
            message: "Senha alterada com sucesso!",
            status: "success"
        }
    } catch (error: any) {
        console.log(error);
        return {
            message: "Falha ao alterar senha.",
            status: "error"
        }
    }
}