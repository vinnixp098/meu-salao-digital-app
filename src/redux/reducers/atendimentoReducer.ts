import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { IAtendimentoState, IAtendimentoItem, AtendimentoStatus } from '../../core/models/interfaces/IAtendimento';
import {
  getAtendimentos,
  updateAtendimentoStatus,
  createAtendimento,
  addItem,
  removeItem,
  updateItem,
  NovoAtendimento,
} from '../../core/services/atendimento/atendimentoService';

export const fetchAtendimentos = createAsyncThunk(
  'atendimento/fetchAll',
  async (_, { rejectWithValue }) => {
    try { return await getAtendimentos(); }
    catch (e: any) { return rejectWithValue(e.message); }
  }
);

export const addServicoToAtendimento = createAsyncThunk(
  'atendimento/addItem',
  async ({ id, item }: { id: string; item: IAtendimentoItem }, { rejectWithValue }) => {
    try { return await addItem(id, item); }
    catch (e: any) { return rejectWithValue(e.message); }
  }
);

export const removeServicoFromAtendimento = createAsyncThunk(
  'atendimento/removeItem',
  async ({ id, nomeServico }: { id: string; nomeServico: string }, { rejectWithValue }) => {
    try { return await removeItem(id, nomeServico); }
    catch (e: any) { return rejectWithValue(e.message); }
  }
);

export const updateServicoItem = createAsyncThunk(
  'atendimento/updateItem',
  async ({ id, nomeServico, item }: { id: string; nomeServico: string; item: IAtendimentoItem }, { rejectWithValue }) => {
    try { return await updateItem(id, nomeServico, item); }
    catch (e: any) { return rejectWithValue(e.message); }
  }
);

export const addAtendimento = createAsyncThunk(
  'atendimento/create',
  async (data: NovoAtendimento, { rejectWithValue }) => {
    try { return await createAtendimento(data); }
    catch (e: any) { return rejectWithValue(e.message); }
  }
);

export const changeAtendimentoStatus = createAsyncThunk(
  'atendimento/changeStatus',
  async ({ id, status }: { id: string; status: AtendimentoStatus }, { rejectWithValue }) => {
    try { return await updateAtendimentoStatus(id, status); }
    catch (e: any) { return rejectWithValue(e.message); }
  }
);

const initialState: IAtendimentoState = { list: [], loading: false, error: null };

const atendimentoSlice = createSlice({
  name: 'atendimento',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAtendimentos.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchAtendimentos.fulfilled, (state, action) => { state.loading = false; state.list = action.payload; })
      .addCase(fetchAtendimentos.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
      .addCase(changeAtendimentoStatus.fulfilled, (state, action) => {
        const i = state.list.findIndex((a) => a.id === action.payload.id);
        if (i !== -1) state.list[i] = action.payload;
      })
      .addCase(addAtendimento.fulfilled, (state, action) => { state.list.unshift(action.payload); })
      .addCase(addServicoToAtendimento.fulfilled, (state, action) => {
        const i = state.list.findIndex((a) => a.id === action.payload.id);
        if (i !== -1) state.list[i] = action.payload;
      })
      .addCase(removeServicoFromAtendimento.fulfilled, (state, action) => {
        const i = state.list.findIndex((a) => a.id === action.payload.id);
        if (i !== -1) state.list[i] = action.payload;
      })
      .addCase(updateServicoItem.fulfilled, (state, action) => {
        const i = state.list.findIndex((a) => a.id === action.payload.id);
        if (i !== -1) state.list[i] = action.payload;
      });
  },
});

export default atendimentoSlice.reducer;
