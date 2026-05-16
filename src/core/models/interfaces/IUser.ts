export interface IUser {
  id: number;
  name: string;
  email: string;
}

export interface IAuthState {
  isAuthenticated: boolean;
  token: string | null;
  user: IUser | null;
  loading: boolean;
  error: string | null;
}
