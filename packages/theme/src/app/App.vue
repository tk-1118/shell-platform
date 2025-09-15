<template>
  <div class="theme-demo">
    <header class="demo-header">
      <h1>主题系统演示</h1>
      <div class="theme-controls">
        <el-button @click="switchToLight" :type="theme === 'light' ? 'primary' : 'default'">
          亮色模式
        </el-button>
        <el-button @click="switchToDark" :type="theme === 'dark' ? 'primary' : 'default'">
          暗色模式
        </el-button>
        <el-button @click="switchToAdmin" :type="theme === 'admin' ? 'primary' : 'success'">
          管理系统主题
        </el-button>
        <el-tag :type="theme === 'light' ? 'success' : theme === 'dark' ? 'warning' : 'primary'">
          当前: {{ 
            theme === 'light' ? '亮色模式' : 
            theme === 'dark' ? '暗色模式' : 
            '管理系统主题' 
          }}
        </el-tag>
      </div>
    </header>

    <main class="demo-content">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-card header="按钮组件">
            <div class="component-demo">
              <el-button>默认按钮</el-button>
              <el-button type="primary">主要按钮</el-button>
              <el-button type="success">成功按钮</el-button>
              <el-button type="warning">警告按钮</el-button>
              <el-button type="danger">危险按钮</el-button>
            </div>
          </el-card>
        </el-col>
        
        <el-col :span="12">
          <el-card header="输入组件">
            <div class="component-demo">
              <el-input v-model="inputValue" placeholder="请输入内容" />
              <el-select v-model="selectValue" placeholder="请选择">
                <el-option label="选项1" value="1" />
                <el-option label="选项2" value="2" />
              </el-select>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <el-row style="margin-top: 20px;">
        <el-col :span="24">
          <el-card header="表格组件">
            <el-table :data="tableData" style="width: 100%">
              <el-table-column prop="name" label="姓名" width="180" />
              <el-table-column prop="age" label="年龄" width="180" />
              <el-table-column prop="address" label="地址" />
            </el-table>
          </el-card>
        </el-col>
      </el-row>

      <!-- 管理系统主题专用展示区域 -->
      <div v-if="theme === 'admin'" class="admin-demo" style="margin-top: 20px;">
        <h2>管理系统主题预览</h2>
        <div class="admin-layout" style="border-radius: 8px; overflow: hidden; min-height: 400px;">
          <div class="admin-header">
            <span style="font-weight: 600; color: var(--color-primary);">后台管理系统</span>
            <div>
              <el-button size="small">设置</el-button>
              <el-button type="primary" size="small">用户中心</el-button>
            </div>
          </div>
          <div style="display: flex;">
            <div class="admin-sidebar">
              <div class="admin-sidebar-item active">
                📊 数据概览
              </div>
              <div class="admin-sidebar-item">
                👥 用户管理
              </div>
              <div class="admin-sidebar-item">
                📝 内容管理
              </div>
              <div class="admin-sidebar-item">
                ⚙️ 系统设置
              </div>
            </div>
            <div style="flex: 1; padding: var(--spacing-md);">
              <div class="admin-breadcrumb">
                <span class="admin-breadcrumb-item">首页</span>
                <span class="admin-breadcrumb-separator">/</span>
                <span class="admin-breadcrumb-item active">数据概览</span>
              </div>
              
              <el-row :gutter="16" style="margin-bottom: 16px;">
                <el-col :span="6">
                  <div class="admin-stat-card">
                    <div class="admin-stat-number">1,234</div>
                    <div class="admin-stat-label">总用户数</div>
                  </div>
                </el-col>
                <el-col :span="6">
                  <div class="admin-stat-card">
                    <div class="admin-stat-number">567</div>
                    <div class="admin-stat-label">今日访问</div>
                  </div>
                </el-col>
                <el-col :span="6">
                  <div class="admin-stat-card">
                    <div class="admin-stat-number">89</div>
                    <div class="admin-stat-label">活跃用户</div>
                  </div>
                </el-col>
                <el-col :span="6">
                  <div class="admin-stat-card">
                    <div class="admin-stat-number">12</div>
                    <div class="admin-stat-label">新增内容</div>
                  </div>
                </el-col>
              </el-row>
              
              <div class="admin-card">
                <div class="admin-card-header">用户列表</div>
                <div class="admin-table">
                  <div class="admin-table-header">
                    <el-row>
                      <el-col :span="6">用户名</el-col>
                      <el-col :span="6">邮箱</el-col>
                      <el-col :span="6">状态</el-col>
                      <el-col :span="6">操作</el-col>
                    </el-row>
                  </div>
                  <div class="admin-table-row" v-for="user in sampleUsers" :key="user.id">
                    <el-row>
                      <el-col :span="6">{{ user.name }}</el-col>
                      <el-col :span="6">{{ user.email }}</el-col>
                      <el-col :span="6">
                        <span :class="`admin-status-tag admin-status-tag--${user.status}`">
                          {{ user.statusText }}
                        </span>
                      </el-col>
                      <el-col :span="6">
                        <el-button size="small" type="primary">编辑</el-button>
                        <el-button size="small" type="danger">删除</el-button>
                      </el-col>
                    </el-row>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useTheme } from '../lib/index';

const { theme, toggle, switchToLight, switchToDark, switchToAdmin } = useTheme();

const inputValue = ref('');
const selectValue = ref('');

const tableData = ref([
  { name: '张三', age: 28, address: '上海市普陀区金沙江路 1518 弄' },
  { name: '李四', age: 32, address: '上海市普陀区金沙江路 1517 弄' },
  { name: '王五', age: 26, address: '上海市普陀区金沙江路 1519 弄' }
]);

const sampleUsers = ref([
  { id: 1, name: '管理员', email: 'admin@example.com', status: 'success', statusText: '正常' },
  { id: 2, name: '编辑员', email: 'editor@example.com', status: 'warning', statusText: '待审核' },
  { id: 3, name: '用户A', email: 'user@example.com', status: 'danger', statusText: '已禁用' },
  { id: 4, name: '测试员', email: 'test@example.com', status: 'info', statusText: '测试中' }
]);
</script>

<style scoped>
.theme-demo {
  min-height: 100vh;
  padding: 20px;
}

.demo-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding: 20px 0;
  border-bottom: 1px solid var(--color-border-lighter);
}

.theme-controls {
  display: flex;
  gap: 12px;
  align-items: center;
}

.demo-content {
  max-width: 1200px;
  margin: 0 auto;
}

.component-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>