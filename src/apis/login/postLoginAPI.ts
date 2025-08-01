import { http } from "@/utils";
export type TLoginForm = {
  username: string;
  password: string;
};
export type TUserInfo = {
  id: number;
  username: string;
  email: string;
  nickname: string;
  avatar: any;
  phone: any;
  gender: string;
  hasPassword: boolean;
  hasWechat: boolean;
  emailVerified: number;
  phoneVerified: number;
  lastLoginAt: string;
  lastLoginPlatform: string;
};
export type TLoginResult = {
  accessToken: string;
  user: TUserInfo;
};
export const postLoginAPI = (data: TLoginForm) => {
  return http<TLoginResult>({
    url: "/api/auth/login",
    method: "POST",
    data,
  });
};
