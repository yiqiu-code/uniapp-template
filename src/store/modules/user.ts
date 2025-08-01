import { defineStore } from "pinia";
import { ref } from "vue";
import { setToken as setTokenStorage, removeToken, getToken as getTokenStorage } from "@/utils/token";
import { postLoginAPI,type TUserInfo,type TLoginForm } from "@/apis/login/postLoginAPI"
// 通用登录表单接口
export const useUserStore = defineStore(
  "user",
  () => {
    const userInfo = ref<TUserInfo | null>(null);
    const token = ref<string>('');
    const isLoggedIn = ref<boolean>(false);

    // Token相关方法
    const setToken = (val: string) => {
      token.value = val;
      isLoggedIn.value = !!val;
      // 同步到 storage
      setTokenStorage(val);
    };

    const clearToken = () => {
      token.value = '';
      isLoggedIn.value = false;
      // 同步清除 storage
      removeToken();
    };

    const getToken = () => {
      // 优先从 store 获取，如果没有则从 storage 获取
      if (token.value) {
        return token.value;
      }
      const storageToken = getTokenStorage();
      if (storageToken) {
        token.value = storageToken;
        isLoggedIn.value = true;
      }
      return storageToken;
    };

    // 用户信息相关方法
    const setUserInfo = (info: TUserInfo) => {
      userInfo.value = info;
    };

    const clearUserInfo = () => {
      userInfo.value = null;
    };

    // 登录方法 - 需要根据实际API调整
    const login = async (data: TLoginForm) => {
      try {
        const res = await postLoginAPI(data);
        console.log(res)
        if (res.data?.accessToken) {
          setToken(res.data.accessToken);
          if (res.data.user) {
            setUserInfo(res.data.user);
          }
        }
        console.log('登录方法待实现', data);
      } catch (error) {
        console.error('登录失败:', error);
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
      // 只持久化用户信息，token 通过 token 工具管理
      paths: ['userInfo']
    },
  }
);