import type { App } from "vue";
import ElementPlus from "element-plus";
// 可选：设置语言/全局尺寸/命名空间
// import zhCn from 'element-plus/dist/locale/zh-cn.mjs';

export interface EPOptions {
  size?: "default" | "small" | "large";
  // locale?: any;
  namespace?: string;
}

export function installElementPlus(app: App, opts: EPOptions = {}) {
  app.use(ElementPlus, {
    size: opts.size ?? "default",
    // locale: opts.locale ?? zhCn,
    namespace: opts.namespace ?? "hehe" // 使用 hehe 作为默认命名空间
  });
}
