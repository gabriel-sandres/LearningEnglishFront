export interface UserRegisterPayload {
  name:string,
  email: string,
  password: string,
  cefr: string,
};
export interface UserLoginPayload{
  email: string,
  password: string,
};
export interface UserRegisterResponse{
  message: string,
  user: User
};
export interface UserLoginResponse{
  message: string,
  user: User
};

export interface RedefinePasswordResponse{
  message: string,
  user: User
};

export interface GetAllUsersResponse{
  message: string,
  users: User[]
};

export interface User{
  id: string,
  name: string,
  email:string,
  privilege: string,
  cefr: string,
  firstAccess:boolean,
  timeline:number,
  studyTimeSeconds: number,
  token?: string
};
