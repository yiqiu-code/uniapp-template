import { useUserStore } from "./../store/modules/user";
import { getAuthHeader, removeToken } from "./token";

const baseUrl = 'http://localhost:3000';

const httpInterceptor = {
  invoke(options: UniApp.RequestOptions) {
    if (!options.url.startsWith("http")) {
      options.url = baseUrl + options.url;
    }
    options.timeout = 10000;
    options.header = {
      ...options.header,
    };
    
    // 使用 token 工具获取 Authorization header
    const authHeader = getAuthHeader();
    if (authHeader) {
      options.header.Authorization = authHeader;
    }
  },
};

uni.addInterceptor("request", httpInterceptor);
uni.addInterceptor("uploadFile", httpInterceptor);

interface Data<T> {
  code: string;
  message: string;
  data: T;
}

export const http = <T>(options: UniApp.RequestOptions) => {
  return new Promise<Data<T>>((resolve, reject) => {
    uni.request({
      ...options,
      success(res) {
        console.log(res)
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data as Data<T>);
        } else {
          // 在 401 处理中
          if (res.statusCode === 401) {
            // 使用 token 工具清除 token
            removeToken();
            const store = useUserStore();
            store.clearToken();
            store.clearUserInfo();
            
            uni.showToast({
              title: (res.data as Data<T>).message || "登录已过期",
              icon: "none",
            });
            uni.reLaunch({
              url: "/pages/login/index",
            });
          }
          reject(res);
        }
      },
      fail(err) {
        uni.showToast({
          title: "网络错误",
          icon: "none",
        });
        reject(err);
      },
    });
  });
};