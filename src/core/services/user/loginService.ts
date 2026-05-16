import { LoginCredentials, LoginResponse } from '../../models/types';

const MOCK_USER = {
  id: 1,
  name: 'Amanda Silva',
  email: 'admin@beauty.com',
};

const MOCK_PASSWORD = '123456';
const MOCK_TOKEN = 'mock-jwt-token-salao-digital-2024';

export async function loginService(credentials: LoginCredentials): Promise<LoginResponse> {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (credentials.email === MOCK_USER.email && credentials.password === MOCK_PASSWORD) {
    return { token: MOCK_TOKEN, user: MOCK_USER };
  }

  throw new Error('E-mail ou senha inválidos.');
}
