import { configureStore } from '@reduxjs/toolkit';
import authReducer from './reducers/authReducer';
import atendimentoReducer from './reducers/atendimentoReducer';
import appReducer from './reducers/appReducer';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    app: appReducer,
    atendimento: atendimentoReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
