import { http } from "@/utils";
export type TLoginForm = {
  username: string
  password: string
}
interface TLoginResponse {
  accessToken: string
  userInfo: {
    id: string
    username: string
    email: string
  }
}
export const postLoginAPI = (data:TLoginForm)=>{
    return http<TLoginResponse>({
        url:'/login',
        method:'POST',
        data
    })
}