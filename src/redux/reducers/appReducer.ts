import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { IAuthState, IUser } from '../../core/models/interfaces/IUser';
import { UserPreRegistro } from '@/core/services/user/checkEmailService';
import { IAppState } from '@/core/models/interfaces/IAppState';
import { NotificationBarProps } from '@/components/NotificationBarProps/NotificationBarProps';

const initialState: IAppState = {
    notificator: {
        message: "",
        setAtivar: () => { },
        status: "error",
        time: 0
    }
};

const appSlice = createSlice({
    name: 'app',
    initialState,
    reducers: {
        setNotificator(state, action: PayloadAction<NotificationBarProps>) {
            state.notificator = action.payload;
        },
    }
});

export const {
    setNotificator
} = appSlice.actions;
export default appSlice.reducer;
