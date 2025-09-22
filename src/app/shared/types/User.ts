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

export interface UserCreatePayload{
  privilege?:string,
  name:string,
  email: string,
  password: string,
  cefr: string,
};

export interface UserEditPayload{
  privilege?:string,
  name:string,
  email: string,
  password?: string,
  cefr: string,
  id:string
};

export interface GetAllUsersResponse{
  message: string,
  users: User[]
};

export interface UserResponse{
  message: string,
  user: User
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
