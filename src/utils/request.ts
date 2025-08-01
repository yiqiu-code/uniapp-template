import { useUserStore } from "./../store/modules/user";
const baseUrl = "https://note-api.zth.org.cn";

const httpInterceptor = {
  invoke(options: UniApp.RequestOptions) {
    // 在拦截器内部获取 store
    const store = useUserStore();

    if (!options.url.startsWith("http")) {
      options.url = baseUrl + options.url;
    }
    options.timeout = 10000;
    options.header = {
      ...options.header,
    };
    // const token = store.userInfo?.token
    const user = uni.getStorageSync("user");
    if (user) {
      const { token } = JSON.parse(user);
      if (token) {
        options.header.Authorization = `Bearer ${token}`;
      }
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
  // 在请求方法内部获取 store
  return new Promise<Data<T>>((resolve, reject) => {
    uni.request({
      ...options,
      success(res) {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data as Data<T>);
        } else {
          // 在 401 处理中
          if (res.statusCode === 401) {
            uni.clearStorageSync();
            const store = useUserStore();
            store.clearToken(); // 清除 store 中的 token
            uni.showToast({
              title: (res.data as Data<T>).message,
              icon: "none",
            });
            uni.navigateTo({
              url: "/pages/login/index",
            });
          }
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
