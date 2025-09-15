# Element Plus 使用指南

## 🎯 概述

Element Plus 已完全集成到 `hehe-ui` 中，使用 `#3461ff` 作为主题色，`hehe` 作为命名空间。

## 🚀 快速开始

### 1. 安装依赖

```bash
# ✅ 正确方式 - 只需安装 hehe-ui
pnpm add hehe-ui

# ❌ 错误方式 - 禁止直接安装
pnpm add element-plus
```

### 2. 应用中使用

```typescript
// main.ts
import { createApp } from 'vue'
import App from './App.vue'
import OrgUI from 'hehe-ui'

const app = createApp(App)
app.use(OrgUI) // 自动安装 Element Plus + 自定义组件
app.mount('#app')
```

### 3. 组件使用

```vue
<template>
  <div>
    <!-- Element Plus 组件（hehe 命名空间） -->
    <hehe-button type="primary">主要按钮</hehe-button>
    <hehe-button type="success">成功按钮</hehe-button>
    
    <hehe-input 
      v-model="value" 
      placeholder="请输入内容"
    />
    
    <hehe-card>
      <template #header>
        <span>卡片标题</span>
      </template>
      <p>卡片内容</p>
    </hehe-card>
    
    <!-- 自定义组件 -->
    <XButton type="primary">自定义按钮</XButton>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { XButton } from 'hehe-ui'

const value = ref('')
</script>
```

## 🎨 主题配置

### 主色系
- 主色：`#3461ff`
- 浅色变体：`#6686ff`, `#8aa2ff`, `#b3c2ff`, `#c7d1ff`, `#dde3ff`
- 深色变体：`#2b4ed1`

### 命名空间
- 默认命名空间：`hehe`
- 避免与其他 Element Plus 实例冲突

### CSS 变量
```css
:root {
  --el-color-primary: #3461ff;
  --el-color-primary-light-3: #6686ff;
  --el-color-primary-dark-2: #2b4ed1;
}
```

## 📦 可用组件

### 基础组件
- `<hehe-button>` - 按钮
- `<hehe-input>` - 输入框
- `<hehe-select>` - 选择器
- `<hehe-option>` - 选项
- `<hehe-tag>` - 标签

### 布局组件
- `<hehe-row>` - 行
- `<hehe-col>` - 列
- `<hehe-card>` - 卡片

### 导航组件
- `<hehe-menu>` - 菜单
- `<hehe-menu-item>` - 菜单项

### 数据展示
- `<hehe-table>` - 表格
- `<hehe-table-column>` - 表格列

### 表单组件
- `<hehe-form>` - 表单
- `<hehe-form-item>` - 表单项

### 反馈组件
- `<hehe-dialog>` - 对话框
- `ElMessage` - 消息提示（函数调用）
- `ElMessageBox` - 消息弹框（函数调用）
- `ElNotification` - 通知（函数调用）

## 🔧 高级用法

### 手动控制安装

```typescript
// 如果需要自定义配置
import { installElementPlus } from 'hehe-ui'

app.use(installElementPlus, {
  size: 'small',        // 全局尺寸
  namespace: 'hehe'     // 命名空间（默认）
})
```

### 按需导入组件

```typescript
import { 
  ElButton, 
  ElInput, 
  ElCard,
  ElMessage 
} from 'hehe-ui'

// 在组件中使用
ElMessage.success('操作成功！')
```

### 样式覆盖

```css
/* 全局覆盖 */
.hehe-button {
  border-radius: 8px; /* 自定义圆角 */
}

/* 特定组件覆盖 */
.my-custom-button.hehe-button--primary {
  background: linear-gradient(45deg, #3461ff, #6686ff);
}
```

## 🚨 注意事项

### 禁用依赖
- ❌ 禁止产品子包直接安装 `element-plus`
- ❌ 禁止产品子包安装其他 UI 库（如 `ant-design-vue`）
- ✅ 统一使用 `hehe-ui` 提供的组件

### 版本管理
- Element Plus 版本由 `infra-versions` SSOT 统一管控
- 升级时只需修改 SSOT 配置，所有子包自动同步

### 命名空间
- 使用 `hehe-` 前缀的组件标签
- CSS 类名也会带有 `hehe-` 前缀
- 避免与页面中其他 Element Plus 实例冲突

## 📊 构建优化

### Tree Shaking
- 未使用的 Element Plus 组件会被自动移除
- 建议按需导入减少包体积

### 代码分割
```typescript
// 动态导入大型组件
const HeavyComponent = defineAsyncComponent(() => 
  import('hehe-ui').then(m => m.ElTable)
)
```

## 🔍 调试技巧

### 检查组件注册
```javascript
// 开发工具中查看已注册组件
console.log(app._context.components)
```

### 样式调试
```css
/* 临时显示所有 hehe 组件边框 */
[class*="hehe-"] {
  border: 1px solid red !important;
}
```

## 📚 相关文档

- [Element Plus 官方文档](https://element-plus.org/)
- [壳应用平台文档](../README.md)
- [版本管理指南](../infra-versions/README.md)
