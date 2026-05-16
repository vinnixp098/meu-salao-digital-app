import { IUser } from '../../models/interfaces/IUser';

const MOCK_TOKEN = 'mock-jwt-token-salao-digital-2024';

const MOCK_USER: IUser = {
  id: 1,
  name: 'Amanda Silva',
  email: 'admin@beauty.com',
};

export async function loginByTokenUser(token: string): Promise<IUser> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (token === MOCK_TOKEN) {
    return MOCK_USER;
  }

  throw new Error('Token inválido ou expirado.');
}
