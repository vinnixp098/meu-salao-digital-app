import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { IAtendimentoState, IAtendimentoservicos, AtendimentoStatus } from '../../core/models/interfaces/IAtendimento';
const initialState: IAtendimentoState = { list: [], loading: false, error: null };

const atendimentoSlice = createSlice({
  name: 'atendimento',
  initialState,
  reducers: {},
  
});

export default atendimentoSlice.reducer;
