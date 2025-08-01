import { http } from "@/utils";
export interface IUserInfo {
  nickname: string;
  password?: string;
  email: string;
  avatar: string;
  introduction: string;
}
export const putUserInfoAPI = (data: IUserInfo) => {
  return http({
    url: "/updateUserInfo",
    method: "PUT",
    data,
  });
};
