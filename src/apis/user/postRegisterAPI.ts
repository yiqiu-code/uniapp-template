import { http } from "@/utils";

export const postRegisterAPI =(data: any) => {
  return http({
    url: '/register',
    method: 'POST',
    data
  })
}