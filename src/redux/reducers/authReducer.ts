import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { IAuthState } from '../../core/models/interfaces/IUser';
import { LoginCredentials } from '../../core/models/types';
import { loginService } from '../../core/services/user/loginService';
import { loginByTokenUser } from '../../core/services/user/loginByTokenUser';
import { UserPreRegistro } from '@/core/services/user/checkEmailService';

const TOKEN_KEY = '@salao:token';

export const loginThunk = createAsyncThunk(
  'auth/login',
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    try {
      const response = await loginService(credentials);
      await AsyncStorage.setItem(TOKEN_KEY, `${response.email}${response.usuario}`);
      return response;
    } catch (e: any) {
      return rejectWithValue(e.message);
    }
  }
);

export const restoreAuthThunk = createAsyncThunk(
  'auth/restore',
  async (_, { rejectWithValue }) => {
    try {
      const token = await AsyncStorage.getItem(TOKEN_KEY);
      if (!token) throw new Error('Sem token');
      const user = await loginByTokenUser(token);
      return { token, user };
    } catch (e: any) {
      return rejectWithValue(e.message);
    }
  }
);

export const logoutThunk = createAsyncThunk('auth/logout', async () => {
  await AsyncStorage.removeItem(TOKEN_KEY);
});

const initialState: IAuthState = {
  isAuthenticated: false,
  token: null,
  user: null,
  userPreRegistro: null,
  loading: true,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
    setUserPreRegistro(state, action: PayloadAction<UserPreRegistro>) {
      state.userPreRegistro = action.payload;
    },
    resetUserPreRegistro(state){
      state.userPreRegistro = null;
    }

  },

  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.token = action.payload.email;
        state.user = {
          email: action.payload.email,
          name: action.payload.usuario
        }
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(restoreAuthThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(restoreAuthThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(restoreAuthThunk.rejected, (state) => {
        state.loading = false;
        state.isAuthenticated = false;
      })
      .addCase(logoutThunk.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.token = null;
        state.user = null;
        state.loading = false;
      })
  },
});

export const { clearError, setUserPreRegistro, resetUserPreRegistro } = authSlice.actions;
export default authSlice.reducer;
