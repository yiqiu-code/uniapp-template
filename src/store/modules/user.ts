// import { ILoginParams } from "@/apis";
import { getUserInfoAPI, postLogoutAPI, postRegisterAPI, type IUserInfoItem } from "@/apis";
import { postLoginAPI } from "@/apis/login";
import type { TLoginForm } from "@/apis/login/postLoginAPI";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useUserStore = defineStore(
  "user",
  () => {
    const userInfo = ref<IUserInfoItem | null>(null);
    const token = ref<string>('')
    const setToken = (val:string)=>{
      token.value = val
    }
    const clearToken = ()=>{
      token.value = ''
    }
    // 登录
    const login = async(data:TLoginForm)=>{
      const res = await postLoginAPI(data);
      if(res.data?.accessToken) {
        setToken(res.data.accessToken)
      }
    }
    // 获取用户信息
    const getUserInfo = async () => {
      const res = await getUserInfoAPI();
      if (res.data) {
        userInfo.value = res.data;
      }
    };
    // 退出登录
    const logout = async () => {
      await postLogoutAPI()
      clearToken()
      clearUserInfo()
    }
    const clearUserInfo = ()=>{
      userInfo.value = null
    }
    const getToken = ()=>{
      return token.value
    }

    const postRegister = async (data:any)=>{
      return postRegisterAPI(data)
    }
    return {
      userInfo,
      login,
      token,
      getToken,
      clearToken,
      getUserInfo,
      clearUserInfo,
      logout,
      postRegister
    };
  },
  {
    persist: {
      storage: {
        setItem(key, value) {
          uni.setStorageSync(key, value);
        },
        getItem(key) {
          return uni.getStorageSync(key);
        },
      },
    },
  }
);
