import { createPinia } from "pinia";
import persite from "pinia-plugin-persistedstate";
const pinia = createPinia();
pinia.use(persite);

export * from "./modules";
export default pinia;


// export * from "./modules";