/**
 * Token管理工具 - 基础增删改查
 */

const TOKEN_KEY = 'token';

/**
 * 获取token
 */
export function getToken(): string {
  try {
    return uni.getStorageSync(TOKEN_KEY) || '';
  } catch (error) {
    console.error('获取token失败:', error);
    return '';
  }
}

/**
 * 设置token
 */
export function setToken(token: string): void {
  try {
    if (token) {
      uni.setStorageSync(TOKEN_KEY, token);
    }
  } catch (error) {
    console.error('设置token失败:', error);
  }
}

/**
 * 移除token
 */
export function removeToken(): void {
  try {
    uni.removeStorageSync(TOKEN_KEY);
  } catch (error) {
    console.error('移除token失败:', error);
  }
}

/**
 * 检查token是否存在
 */
export function hasToken(): boolean {
  const token = getToken();
  return !!token && token.trim() !== '';
}

/**
 * 获取Authorization header格式
 */
export function getAuthHeader(): string {
  const token = getToken();
  return token ? `Bearer ${token}` : '';
}