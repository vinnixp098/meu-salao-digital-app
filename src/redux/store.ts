import { configureStore } from '@reduxjs/toolkit';
import authReducer from './reducers/authReducer';
import atendimentoReducer from './reducers/atendimentoReducer';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    atendimento: atendimentoReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
