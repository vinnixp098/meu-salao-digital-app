import { UserPreRegistro } from "@/core/services/user/checkEmailService";

export interface IUser {
  name: string;
  email: string;
  empresaId: number;
  perfil: string

}

export interface IAuthState {
  isAuthenticated: boolean;
  token: string | null;
  user: IUser | null;
  userPreRegistro: UserPreRegistro | null;
  loading: boolean;
  error: string | null;
}
