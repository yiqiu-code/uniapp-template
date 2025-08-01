import { http } from "@/utils";

export const logout = () => {
  return http({
    url: '/logout',
    method: 'POST'
  })
}