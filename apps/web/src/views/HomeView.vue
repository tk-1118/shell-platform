<template>
  <div class="home">
    <h1>欢迎使用壳应用平台</h1>
    <p>基于 Vite 7 + Vue 3.5 + TypeScript 5.9</p>
    
    <div class="features">
      <div class="feature-card">
        <h3>🔐 认证系统</h3>
        <p>集成统一的用户认证和权限管理</p>
      </div>
      
      <div class="feature-card">
        <h3>🎨 UI 组件库</h3>
        <p>基于 Element Plus 的统一 UI 组件（hehe 命名空间）</p>
        <div class="demo-buttons">
          <button class="x-button">默认按钮</button>
          <button class="x-button primary">主要按钮</button>
          <hehe-button type="primary">Element Plus 按钮</hehe-button>
          <hehe-button type="success">成功按钮</hehe-button>
        </div>
      </div>
      
      <div class="feature-card">
        <h3>🛠️ 共享工具</h3>
        <p>通用工具函数和 Vue Composables</p>
        <div class="demo-tools">
          <p>当前时间：{{ currentTime }}</p>
          <button @click="toggle" class="x-button">
            切换状态：{{ state ? '开启' : '关闭' }}
          </button>
          <hehe-tag :type="state ? 'success' : 'info'">
            状态：{{ state ? '开启' : '关闭' }}
          </hehe-tag>
        </div>
      </div>
      
      <div class="feature-card">
        <h3>🌙 主题系统</h3>
        <p>支持亮色/暗色主题切换</p>
        <div class="demo-theme">
          <div class="theme-buttons">
            <button @click="switchToLight" :class="['x-button', currentTheme === 'light' ? 'primary' : '']">
              亮色模式
            </button>
            <button @click="switchToDark" :class="['x-button', currentTheme === 'dark' ? 'primary' : '']">
              暗色模式
            </button>
            <button @click="switchToAdmin" :class="['x-button', currentTheme === 'admin' ? 'primary' : '']">
              管理系统主题
            </button>
          </div>
          <hehe-card class="theme-card">
            <p>当前主题：{{ 
              currentTheme === 'light' ? '亮色模式' : 
              currentTheme === 'dark' ? '暗色模式' : 
              '管理系统主题 (#eff7ff)' 
            }}</p>
            <hehe-input v-model="demoInput" placeholder="测试输入框样式" style="margin-top: 8px;" />
          </hehe-card>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { formatDate, useToggle } from '@org/shared';
import { useTheme } from '@org/theme';

// 共享工具演示
const currentTime = ref('');
const { state, toggle } = useToggle(false);

// 主题系统演示
const { theme: currentTheme, switchToLight, switchToDark, switchToAdmin } = useTheme();

// 演示输入
const demoInput = ref('测试 #3461ff 主题色');

onMounted(() => {
  // 更新时间显示
  const updateTime = () => {
    currentTime.value = formatDate(new Date());
  };
  updateTime();
  setInterval(updateTime, 1000);
});
</script>

<style scoped>
.home {
  text-align: center;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.feature-card {
  background: var(--color-bg-secondary, #f5f7fa);
  border: 1px solid var(--color-border-lighter, #ebeef5);
  border-radius: 8px;
  padding: 1.5rem;
  transition: all 0.3s ease;
}

.feature-card:hover {
  box-shadow: var(--shadow-light, 0 2px 12px 0 rgba(0, 0, 0, 0.1));
  transform: translateY(-2px);
}

.feature-card h3 {
  margin: 0 0 1rem 0;
  color: var(--color-text, #303133);
}

.feature-card p {
  color: var(--color-text-secondary, #606266);
  margin: 0 0 1rem 0;
}

.demo-buttons, .demo-tools, .demo-theme {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: center;
}

.demo-buttons {
  flex-direction: row;
  justify-content: center;
}

/* 使用 UI 包的按钮样式 */
.x-button {
  padding: 8px 16px;
  border: 1px solid var(--color-border, #dcdfe6);
  border-radius: 4px;
  background: var(--color-bg, #fff);
  color: var(--color-text, #303133);
  cursor: pointer;
  transition: all 0.2s;
}

.x-button:hover {
  background: var(--color-bg-secondary, #f0f0f0);
}

.x-button.primary {
  background: var(--color-primary, #409eff);
  color: white;
  border-color: var(--color-primary, #409eff);
}

.x-button.primary:hover {
  background: var(--color-primary-light, #66b1ff);
}

.theme-card {
  margin-top: 12px;
  max-width: 400px;
}

.theme-buttons {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.theme-buttons .x-button {
  flex: 1;
  min-width: 100px;
}
</style>
