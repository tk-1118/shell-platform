// 注入公共样式（含主题变量与 EP 样式）
import "./style.css";

import type { App } from "vue";
import { installElementPlus } from "./element-plus";

// 你自家的组件
export { default as XButton } from "./components/XButton.vue";

// 提供一个统一 install，调用后：注入 Element Plus + 你的组件
export default {
  install(app: App) {
    installElementPlus(app);
    // app.component("XButton", XButton); // 如果要全局注册
  }
};

// 如果业务方想手动控制，也暴露一个仅安装 EP 的函数
export { installElementPlus };

// 可选：再导出一些常用的 Element Plus 组件
export {
  ElButton,
  ElInput,
  ElSelect,
  ElOption,
  ElCard,
  ElTable,
  ElTableColumn,
  ElTag,
  ElRow,
  ElCol,
  ElMenu,
  ElMenuItem,
  ElForm,
  ElFormItem,
  ElDialog,
  ElMessage,
  ElMessageBox,
  ElNotification
} from "element-plus";
