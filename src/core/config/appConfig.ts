import axios from 'axios';
export const Colors = {
  background: '#F5F0E8',
  dark1: '#4A4035',
  dark2: '#3D3535',
  gradientStart: '#D4A5A5',
  gradientEnd: '#C4855A',
  accent1: '#7A9E87',
  accent2: '#C9A84C',
  light1: '#FAFAFA',
  white: '#FFFFFF',
  statusAndamento: '#7A9E87',
  statusAgendado: '#C9A84C',
  statusFinalizado: '#C4855A',
  statusCancelado: '#C0392B',
  shadow: 'rgba(74, 64, 53, 0.15)',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const APP_NAME = 'Lumien App';

export const api = axios.create({
  baseURL: 'https://meu-salao-digital-api.onrender.com/api/v1',
  // baseURL: 'http://192.168.4.53:8080/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});
