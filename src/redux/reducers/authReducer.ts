import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { IAuthState, IUser } from '../../core/models/interfaces/IUser';
import { UserPreRegistro } from '@/core/services/user/checkEmailService';

const initialState: IAuthState = {
  isAuthenticated: false,
  token: null,
  user: null,
  userPreRegistro: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
    setUser(state, action: PayloadAction<IUser>) {
      state.user = action.payload;
    },
    resetUser(state){
      state.user = null;
    },
    setUserPreRegistro(state, action: PayloadAction<UserPreRegistro>) {
      state.userPreRegistro = action.payload;
    },
    resetUserPreRegistro(state){
      state.userPreRegistro = null;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setAuthenticated(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    resetAuthenticated(state){
      state.isAuthenticated = false;
    },

  }
});

export const { 
  clearError, 
  setUser,
  resetUser,
  setUserPreRegistro, 
  resetUserPreRegistro,
  setLoading,
  setAuthenticated,
  resetAuthenticated
} = authSlice.actions;
export default authSlice.reducer;
