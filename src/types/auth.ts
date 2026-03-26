export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface AlterarSenhaRequest {
  senhaAtual: string;
  novaSenha: string;
}