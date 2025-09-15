import { createApp } from "vue";
import App from "./App.vue";
import { createPinia } from "pinia";
import { router } from "./router";
const app = createApp(App);
app.use(createPinia());
app.use(router);
// 启用 @org/ui、@org/auth：
import OrgUI from "@org/ui";
import "@org/ui/style.css";
app.use(OrgUI);
import { provideAuth, installAuthGuard, createPlatformAuth } from "@org/auth";
provideAuth(app, createPlatformAuth());
installAuthGuard(router);
app.mount("#app");
