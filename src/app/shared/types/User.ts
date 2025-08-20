export interface UserRegisterPayload {
  name:string,
  email: string,
  password: string,
  cefr: string,
};
export interface UserRegisterResponse{
  message: string,
  user: {
      id: string,
      name: string,
      privilege: string,
      cefr: string,
  }
};
export interface UserLoginPayload{
  email: string,
  password: string,
};
export interface UserLoginResponse{
  message: string,
  user: {
      id: string,
      name: string,
      privilege: string,
      cefr: string,
      timeSpentSeconds: number,
      token: string
  }
};

export interface User{
  id: string,
  name: string,
  privilege: string,
  cefr: string,
  timeSpentSeconds: number,
  token: string
};
