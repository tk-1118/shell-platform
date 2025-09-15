import { createApp } from "vue";
import App from "./App.vue";
import { createPinia } from "pinia";
import { router } from "./router";
const app = createApp(App);
app.use(createPinia());
app.use(router);
// 启用 hehe-ui、hehe-auth：
import OrgUI from "hehe-ui";
import "hehe-ui/style.css";
app.use(OrgUI);
import { provideAuth, installAuthGuard, createPlatformAuth } from "hehe-auth";
provideAuth(app, createPlatformAuth());
installAuthGuard(router);
app.mount("#app");
