import { defineStore } from "pinia";
import { ref } from "vue";

// 通用用户信息接口
export interface IUserInfo {
  id?: string | number;
  username?: string;
  nickname?: string;
  avatar?: string;
  email?: string;
  phone?: string;
  [key: string]: any;
}

// 通用登录表单接口
export interface ILoginForm {
  username: string;
  password: string;
  [key: string]: any;
}

export const useUserStore = defineStore(
  "user",
  () => {
    const userInfo = ref<IUserInfo | null>(null);
    const token = ref<string>('');
    const isLoggedIn = ref<boolean>(false);

    // Token相关方法
    const setToken = (val: string) => {
      token.value = val;
      isLoggedIn.value = !!val;
    };

    const clearToken = () => {
      token.value = '';
      isLoggedIn.value = false;
    };

    const getToken = () => {
      return token.value;
    };

    // 用户信息相关方法
    const setUserInfo = (info: IUserInfo) => {
      userInfo.value = info;
    };

    const clearUserInfo = () => {
      userInfo.value = null;
    };

    // 登录方法 - 需要根据实际API调整
    const login = async (data: ILoginForm) => {
      try {
        // TODO: 替换为实际的登录API
        // const res = await loginAPI(data);
        // if (res.data?.token) {
        //   setToken(res.data.token);
        //   if (res.data.userInfo) {
        //     setUserInfo(res.data.userInfo);
        //   }
        // }
        console.log('登录方法待实现', data);
      } catch (error) {
        console.error('登录失败:', error);
        throw error;
      }
    };

    // 获取用户信息方法 - 需要根据实际API调整
    const getUserInfo = async () => {
      try {
        // TODO: 替换为实际的获取用户信息API
        // const res = await getUserInfoAPI();
        // if (res.data) {
        //   setUserInfo(res.data);
        // }
        console.log('获取用户信息方法待实现');
      } catch (error) {
        console.error('获取用户信息失败:', error);
        throw error;
      }
    };

    // 退出登录
    const logout = async () => {
      try {
        // TODO: 替换为实际的退出登录API
        // await logoutAPI();
        clearToken();
        clearUserInfo();
        
        // 清除本地存储
        uni.removeStorageSync('user');
        
        // 跳转到登录页
        uni.reLaunch({
          url: '/pages/login/index'
        });
      } catch (error) {
        console.error('退出登录失败:', error);
        // 即使API调用失败，也要清除本地数据
        clearToken();
        clearUserInfo();
      }
    };

    return {
      userInfo,
      token,
      isLoggedIn,
      setToken,
      clearToken,
      getToken,
      setUserInfo,
      clearUserInfo,
      login,
      getUserInfo,
      logout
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