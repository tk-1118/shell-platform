import { createApp } from "vue";
import App from "./App.vue";
import { createPinia } from "pinia";
import { router } from "./router";

const app = createApp(App);
app.use(createPinia());
app.use(router);

// 启用 @org/ui（已内置 Element Plus）：
import OrgUI from "@org/ui";
app.use(OrgUI);
import { provideAuth, installAuthGuard, createPlatformAuth } from "@org/auth";
provideAuth(app, createPlatformAuth());
installAuthGuard(router);

// 启用 @org/shared、@org/theme：
import { formatDate } from "@org/shared";
import { applyInitialTheme, toggleTheme } from "@org/theme";

// 应用初始主题
applyInitialTheme();

// 示例：使用共享工具
console.log("今天是", formatDate(new Date()));

// 全局主题切换功能（可选）
(window as any).toggleTheme = toggleTheme;

app.mount("#app");