import { createSSRApp } from "vue";
import App from "./App.vue";
// @ts-ignore
import uviewPlus from "uview-plus";
import pinia from "./store/index";
export function createApp() {
  const app = createSSRApp(App);
  app.use(uviewPlus);
  app.use(pinia);
  return {
    app,
  };
}
