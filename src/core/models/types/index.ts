export type RootStackParamList = {
  '(auth)': undefined;
  '(app)': undefined;
  '+not-found': undefined;
};

export type LoginCredentials = {
  email: string;
  password: string;
};

export type LoginResponse = {
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
};
