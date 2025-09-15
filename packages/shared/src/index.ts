// 示例工具函数
export function formatDate(d: Date, locale = "zh-CN") {
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(d);
}

// Vue composable 示例
import { ref } from "vue";
export function useToggle(init = false) {
  const state = ref(init);
  const toggle = () => (state.value = !state.value);
  return { state, toggle };
}

// 通用工具函数
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// API 错误处理
export interface ApiError {
  code: string;
  message: string;
  details?: any;
}

export function handleApiError(error: any): ApiError {
  if (error.response?.data) {
    return {
      code: error.response.data.code || 'UNKNOWN_ERROR',
      message: error.response.data.message || '未知错误',
      details: error.response.data
    };
  }
  return {
    code: 'NETWORK_ERROR',
    message: error.message || '网络请求失败'
  };
}

// 表单校验工具
export const validators = {
  required: (value: any) => !!value || '此字段为必填项',
  email: (value: string) => 
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || '请输入有效的邮箱地址',
  minLength: (min: number) => (value: string) => 
    value.length >= min || `最少需要 ${min} 个字符`,
  maxLength: (max: number) => (value: string) => 
    value.length <= max || `最多允许 ${max} 个字符`
};
