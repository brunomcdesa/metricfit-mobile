import { AxiosResponse } from 'axios';
import { axiosPublic } from '../config/axios';
import { AlterarSenhaRequest, LoginRequest, LoginResponse } from '../types/auth';
import { pMinDelay } from '../utils/promisse';

const authUrl = '/auth';

export const realizarLogin = (request: LoginRequest, delay = 0): Promise<AxiosResponse<LoginResponse>> => {
  const response = axiosPublic.post(`${authUrl}/login`, { ...request });

  return pMinDelay(response, delay);
};

export const alterarSenha = (request: AlterarSenhaRequest, delay = 0): Promise<AxiosResponse<any>> => {
  const response = axiosPublic.put(`${authUrl}/alterar-senha`, { ...request });

  return pMinDelay(response, delay);
};