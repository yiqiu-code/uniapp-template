import { http } from "@/utils";
export interface IUserInfoItem {
  id: string;
  username: string;
  email: string;
  introduction: string;
  avatar: string;
  nickname:string;
  joinTime:string
}
/**
 * 获取用户信息
 */
export const getUserInfoAPI = () => {
  return http<IUserInfoItem>({
    url: '/userInfo',
    method: 'GET'
  })
}