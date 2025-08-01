<template>
  <view class="login-container">
    <!-- 顶部logo区域 -->
    <view class="logo-section">
      <text class="app-name">欢迎使用聊天应用</text>
    </view>

    <!-- 登录表单区域 -->
    <view class="form-section">
      <!-- 模式切换标签 -->
      <view class="mode-tabs">
        <view 
          class="tab-item" 
          :class="{ active: currentMode === 'login' }"
          @click="switchMode('login')"
        >
          登录
        </view>
        <view 
          class="tab-item" 
          :class="{ active: currentMode === 'register' }"
          @click="switchMode('register')"
        >
          注册
        </view>
      </view>

      <!-- 登录模式 -->
      <view v-if="currentMode === 'login'" class="login-mode">
        <!-- 登录方式切换 -->
        <view class="login-type-tabs">
          <view 
            class="type-tab" 
            :class="{ active: loginType === 'account' }"
            @click="loginType = 'account'"
          >
            账号登录
          </view>
          <view 
            class="type-tab" 
            :class="{ active: loginType === 'phone' }"
            @click="loginType = 'phone'"
          >
            手机登录
          </view>
        </view>

        <!-- 账号登录表单 -->
        <view v-if="loginType === 'account'" class="account-login">
          <u-form label-width="70" :model="loginForm" ref="loginFormRef" :rules="loginRules">
            <u-form-item label="用户名" prop="username" border-bottom>
              <u-input 
                v-model="loginForm.username" 
                placeholder="请输入用户名"
                clearable
              />
            </u-form-item>
            <u-form-item label="密码" prop="password" border-bottom>
              <u-input 
                v-model="loginForm.password" 
                type="password"
                placeholder="请输入密码"
                clearable
              />
            </u-form-item>
          </u-form>

          <u-button 
            type="primary"
            shape="round"
            :loading="loading"
            :disabled="!canAccountLogin"
            @click="handleAccountLogin"
            :custom-style="buttonStyle"
          >
            {{ loading ? '登录中...' : '登录' }}
          </u-button>
        </view>

        <!-- 手机登录表单 -->
        <view v-else class="phone-login">
          <u-form label-width="70" :model="phoneForm" ref="phoneFormRef" :rules="phoneRules">
            <u-form-item label="手机号" prop="phone" border-bottom>
              <u-input 
                v-model="phoneForm.phone" 
                placeholder="请输入手机号"
                type="number"
                maxlength="11"
                clearable
              />
            </u-form-item>
            <u-form-item label="验证码" prop="code" border-bottom>
              <u-input 
                v-model="phoneForm.code" 
                placeholder="请输入验证码"
                type="number"
                maxlength="6"
                clearable
              />
              <template #right>
                <u-button 
                  size="small"
                  type="primary"
                  :disabled="!canSendCode || codeCountdown > 0"
                  @click="sendCode"
                  :custom-style="{ 
                    marginLeft: '20rpx',
                    minWidth: '160rpx',
                    height: '60rpx'
                  }"
                >
                  {{ codeCountdown > 0 ? `${codeCountdown}s` : '发送验证码' }}
                </u-button>
              </template>
            </u-form-item>
          </u-form>

          <u-button 
            type="primary"
            shape="round"
            :loading="loading"
            :disabled="!canPhoneLogin"
            @click="handlePhoneLogin"
            :custom-style="buttonStyle"
          >
            {{ loading ? '登录中...' : '登录' }}
          </u-button>
        </view>
      </view>

      <!-- 注册模式 -->
      <view v-else class="register-mode">
        <!-- 注册方式切换 -->
        <view class="login-type-tabs">
          <view 
            class="type-tab" 
            :class="{ active: registerType === 'account' }"
            @click="registerType = 'account'"
          >
            账号注册
          </view>
          <view 
            class="type-tab" 
            :class="{ active: registerType === 'phone' }"
            @click="registerType = 'phone'"
          >
            手机注册
          </view>
        </view>

        <!-- 账号注册表单 -->
        <view v-if="registerType === 'account'" class="account-register">
          <u-form label-width="70" :model="registerForm" ref="registerFormRef" :rules="registerRules">
            <u-form-item label="用户名" prop="username" border-bottom>
              <u-input 
                v-model="registerForm.username" 
                placeholder="请输入用户名"
                clearable
              />
            </u-form-item>
            <u-form-item label="邮箱" prop="email" border-bottom>
              <u-input 
                v-model="registerForm.email" 
                placeholder="请输入邮箱"
                clearable
              />
            </u-form-item>
            <u-form-item label="密码" prop="password" border-bottom>
              <u-input 
                v-model="registerForm.password" 
                type="password"
                placeholder="请输入密码"
                clearable
              />
            </u-form-item>
            <u-form-item label="确认密码" prop="confirmPassword" border-bottom>
              <u-input 
                v-model="registerForm.confirmPassword" 
                type="password"
                placeholder="请再次输入密码"
                clearable
              />
            </u-form-item>
          </u-form>

          <u-button 
            type="primary"
            shape="round"
            :loading="loading"
            :disabled="!canAccountRegister"
            @click="handleAccountRegister"
            :custom-style="buttonStyle"
          >
            {{ loading ? '注册中...' : '注册' }}
          </u-button>
        </view>

        <!-- 手机注册表单 -->
        <view v-else class="phone-register">
          <u-form label-width="70" :model="phoneRegisterForm" ref="phoneRegisterFormRef" :rules="phoneRegisterRules">
            <u-form-item label="手机号" prop="phone" border-bottom>
              <u-input 
                v-model="phoneRegisterForm.phone" 
                placeholder="请输入手机号"
                type="number"
                maxlength="11"
                clearable
              />
            </u-form-item>
            <u-form-item label="验证码" prop="code" border-bottom>
              <u-input 
                v-model="phoneRegisterForm.code" 
                placeholder="请输入验证码"
                type="number"
                maxlength="6"
                clearable
              />
              <template #right>
                <u-button 
                  size="small"
                  type="primary"
                  :disabled="!canSendRegisterCode || registerCodeCountdown > 0"
                  @click="sendRegisterCode"
                  :custom-style="{ 
                    marginLeft: '20rpx',
                    minWidth: '160rpx',
                    height: '60rpx'
                  }"
                >
                  {{ registerCodeCountdown > 0 ? `${registerCodeCountdown}s` : '发送验证码' }}
                </u-button>
              </template>
            </u-form-item>
            <u-form-item label="用户名" prop="username" border-bottom>
              <u-input 
                v-model="phoneRegisterForm.username" 
                placeholder="请输入用户名"
                clearable
              />
            </u-form-item>
            <u-form-item label="密码" prop="password" border-bottom>
              <u-input 
                v-model="phoneRegisterForm.password" 
                type="password"
                placeholder="请输入密码"
                clearable
              />
            </u-form-item>
            <u-form-item label="确认密码" prop="confirmPassword" border-bottom>
              <u-input 
                v-model="phoneRegisterForm.confirmPassword" 
                type="password"
                placeholder="请再次输入密码"
                clearable
              />
            </u-form-item>
          </u-form>

          <u-button 
            type="primary"
            shape="round"
            :loading="loading"
            :disabled="!canPhoneRegister"
            @click="handlePhoneRegister"
            :custom-style="buttonStyle"
          >
            {{ loading ? '注册中...' : '注册' }}
          </u-button>
        </view>
      </view>

      <!-- 忘记密码链接 -->
      <view v-if="currentMode === 'login'" class="forgot-password">
        <text @click="handleForgotPassword">忘记密码？</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { reactive, ref, computed, onUnmounted } from 'vue';
import { useUserStore } from '@/store';
import { onLoad } from '@dcloudio/uni-app';

// Store
const userStore = useUserStore();

// 响应式数据
const loading = ref(false);
const currentMode = ref<'login' | 'register'>('login');
const loginType = ref<'account' | 'phone'>('account');
const registerType = ref<'account' | 'phone'>('account');
const codeCountdown = ref(0);
const registerCodeCountdown = ref(0);
let countdownTimer: number | null = null;
let registerCountdownTimer: number | null = null;

// 表单引用
const loginFormRef = ref();
const phoneFormRef = ref();
const registerFormRef = ref();
const phoneRegisterFormRef = ref();

// 登录表单数据
const loginForm = reactive({
  username: 'admin',
  password: 'admin123'
});

// 手机登录表单数据
const phoneForm = reactive({
  phone: '',
  code: ''
});

// 账号注册表单数据
const registerForm = reactive({
  username: '',
  email: '',
  password: '',
  confirmPassword: ''
});

// 手机注册表单数据
const phoneRegisterForm = reactive({
  phone: '',
  code: '',
  username: '',
  password: '',
  confirmPassword: ''
});

// 表单验证规则
const loginRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在3到20个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ]
};

const phoneRules = {
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  code: [
    { required: true, message: '请输入验证码', trigger: 'blur' },
    { pattern: /^\d{6}$/, message: '验证码为6位数字', trigger: 'blur' }
  ]
};

const registerRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在3到20个字符', trigger: 'blur' },
    { pattern: /^[a-zA-Z0-9_]+$/, message: '用户名只能包含字母、数字和下划线', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在6到20个字符', trigger: 'blur' },
    { pattern: /^(?=.*[a-zA-Z])(?=.*\d)/, message: '密码必须包含字母和数字', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    { 
      validator: (rule: any, value: string, callback: Function) => {
        if (value !== registerForm.password) {
          callback(new Error('两次输入的密码不一致'));
        } else {
          callback();
        }
      }, 
      trigger: 'blur' 
    }
  ]
};

const phoneRegisterRules = {
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  code: [
    { required: true, message: '请输入验证码', trigger: 'blur' },
    { pattern: /^\d{6}$/, message: '验证码为6位数字', trigger: 'blur' }
  ],
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在3到20个字符', trigger: 'blur' },
    { pattern: /^[a-zA-Z0-9_]+$/, message: '用户名只能包含字母、数字和下划线', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在6到20个字符', trigger: 'blur' },
    { pattern: /^(?=.*[a-zA-Z])(?=.*\d)/, message: '密码必须包含字母和数字', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    { 
      validator: (rule: any, value: string, callback: Function) => {
        if (value !== phoneRegisterForm.password) {
          callback(new Error('两次输入的密码不一致'));
        } else {
          callback();
        }
      }, 
      trigger: 'blur' 
    }
  ]
};

// 样式
const buttonStyle = {
  marginTop: '40rpx',
  height: '88rpx',
  fontSize: '18px'
};

// 计算属性
const canAccountLogin = computed(() => {
  return loginForm.username.trim() && loginForm.password.trim() && !loading.value;
});

const canPhoneLogin = computed(() => {
  return phoneForm.phone.trim() && phoneForm.code.trim() && !loading.value;
});

const canSendCode = computed(() => {
  return /^1[3-9]\d{9}$/.test(phoneForm.phone) && !loading.value;
});

const canAccountRegister = computed(() => {
  return registerForm.username.trim() && 
         registerForm.email.trim() && 
         registerForm.password.trim() && 
         registerForm.confirmPassword.trim() && 
         !loading.value;
});

const canPhoneRegister = computed(() => {
  return phoneRegisterForm.phone.trim() && 
         phoneRegisterForm.code.trim() && 
         phoneRegisterForm.username.trim() && 
         phoneRegisterForm.password.trim() && 
         phoneRegisterForm.confirmPassword.trim() && 
         !loading.value;
});

const canSendRegisterCode = computed(() => {
  return /^1[3-9]\d{9}$/.test(phoneRegisterForm.phone) && !loading.value;
});

// 方法
const switchMode = (mode: 'login' | 'register') => {
  currentMode.value = mode;
  // 清空表单
  if (mode === 'login') {
    Object.assign(loginForm, { username: 'admin', password: 'admin123' });
    Object.assign(phoneForm, { phone: '', code: '' });
  } else {
    Object.assign(registerForm, { username: '', email: '', password: '', confirmPassword: '' });
    Object.assign(phoneRegisterForm, { phone: '', code: '', username: '', password: '', confirmPassword: '' });
  }
};

// 账号登录
const handleAccountLogin = async () => {
  if (!canAccountLogin.value) return;
  
  try {
    loading.value = true;
    
    // 表单验证
    const valid = await loginFormRef.value?.validate();
    if (!valid) return;
    
    // 调用登录API
    await userStore.login(loginForm);
    
    uni.showToast({
      title: '登录成功',
      icon: 'success'
    });
    
    // 跳转到首页
    setTimeout(() => {
      uni.switchTab({
        url: '/pages/index/index'
      });
    }, 1500);
    
  } catch (error: any) {
    console.error('登录失败:', error);
    uni.showToast({
      title: error.data.message || '登录失败',
      icon: 'error'
    });
  } finally {
    loading.value = false;
  }
};

// 发送登录验证码
const sendCode = async () => {
  if (!canSendCode.value) return;
  
  try {
    loading.value = true;
    
    // TODO: 调用发送验证码API
    // await sendSmsCodeAPI({ phone: phoneForm.phone, type: 'login' });
    
    // 模拟发送成功
    uni.showToast({
      title: '验证码已发送',
      icon: 'success'
    });
    
    // 开始倒计时
    startCountdown();
    
  } catch (error: any) {
    uni.showToast({
      title: error.data.message || '发送失败',
      icon: 'error'
    });
  } finally {
    loading.value = false;
  }
};

// 发送注册验证码
const sendRegisterCode = async () => {
  if (!canSendRegisterCode.value) return;
  
  try {
    loading.value = true;
    
    // TODO: 调用发送验证码API
    // await sendSmsCodeAPI({ phone: phoneRegisterForm.phone, type: 'register' });
    
    // 模拟发送成功
    uni.showToast({
      title: '验证码已发送',
      icon: 'success'
    });
    
    // 开始倒计时
    startRegisterCountdown();
    
  } catch (error: any) {
    uni.showToast({
      title: error.data.message || '发送失败',
      icon: 'error'
    });
  } finally {
    loading.value = false;
  }
};

// 手机登录
const handlePhoneLogin = async () => {
  if (!canPhoneLogin.value) return;
  
  try {
    loading.value = true;
    
    // 表单验证
    const valid = await phoneFormRef.value?.validate();
    if (!valid) return;
    
    // TODO: 调用手机登录API
    // await phoneLoginAPI(phoneForm);
    
    // 模拟登录成功
    uni.showToast({
      title: '登录成功',
      icon: 'success'
    });
    
    setTimeout(() => {
      uni.switchTab({
        url: '/pages/index/index'
      });
    }, 1500);
    
  } catch (error: any) {
    uni.showToast({
      title: error.data.message || '登录失败',
      icon: 'error'
    });
  } finally {
    loading.value = false;
  }
};

// 账号注册
const handleAccountRegister = async () => {
  if (!canAccountRegister.value) return;
  
  try {
    loading.value = true;
    
    // 表单验证
    const valid = await registerFormRef.value?.validate();
    if (!valid) return;
    
    // TODO: 调用账号注册API
    // await registerAPI({
    //   username: registerForm.username,
    //   email: registerForm.email,
    //   password: registerForm.password
    // });
    
    // 模拟注册成功
    uni.showToast({
      title: '注册成功',
      icon: 'success'
    });
    
    // 切换到登录模式
    setTimeout(() => {
      currentMode.value = 'login';
      loginForm.username = registerForm.username;
    }, 1500);
    
  } catch (error: any) {
    uni.showToast({
      title: error.data.message || '注册失败',
      icon: 'error'
    });
  } finally {
    loading.value = false;
  }
};

// 手机注册
const handlePhoneRegister = async () => {
  if (!canPhoneRegister.value) return;
  
  try {
    loading.value = true;
    
    // 表单验证
    const valid = await phoneRegisterFormRef.value?.validate();
    if (!valid) return;
    
    // TODO: 调用手机注册API
    // await phoneRegisterAPI({
    //   phone: phoneRegisterForm.phone,
    //   code: phoneRegisterForm.code,
    //   username: phoneRegisterForm.username,
    //   password: phoneRegisterForm.password
    // });
    
    // 模拟注册成功
    uni.showToast({
      title: '注册成功',
      icon: 'success'
    });
    
    // 切换到登录模式
    setTimeout(() => {
      currentMode.value = 'login';
      loginForm.username = phoneRegisterForm.username;
    }, 1500);
    
  } catch (error: any) {
    uni.showToast({
      title: error.data.message || '注册失败',
      icon: 'error'
    });
  } finally {
    loading.value = false;
  }
};

// 忘记密码
const handleForgotPassword = () => {
  uni.showToast({
    title: '请联系管理员重置密码',
    icon: 'none'
  });
};

// 登录验证码倒计时
const startCountdown = () => {
  codeCountdown.value = 60;
  countdownTimer = setInterval(() => {
    codeCountdown.value--;
    if (codeCountdown.value <= 0) {
      clearInterval(countdownTimer!);
      countdownTimer = null;
    }
  }, 1000);
};

// 注册验证码倒计时
const startRegisterCountdown = () => {
  registerCodeCountdown.value = 60;
  registerCountdownTimer = setInterval(() => {
    registerCodeCountdown.value--;
    if (registerCodeCountdown.value <= 0) {
      clearInterval(registerCountdownTimer!);
      registerCountdownTimer = null;
    }
  }, 1000);
};

// 页面生命周期
onLoad(() => {
  // 检查是否已登录
  if (userStore.isLoggedIn) {
    uni.switchTab({
      url: '/pages/index/index'
    });
  }
});

onUnmounted(() => {
  if (countdownTimer) {
    clearInterval(countdownTimer);
  }
  if (registerCountdownTimer) {
    clearInterval(registerCountdownTimer);
  }
});
</script>

<style lang="scss" scoped>
.login-container {
  min-height: 100vh;
  background: linear-gradient(180deg, #4facfe 0%, #00f2fe 100%);
  padding: 0 40rpx;
}

.logo-section {
  padding: 60rpx 0 80rpx;
  text-align: center;
  
  .logo {
    width: 120rpx;
    height: 120rpx;
    border-radius: 24rpx;
    background: #ffffff;
    box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.1);
  }
  
  .app-name {
    display: block;
    margin-top: 32rpx;
    font-size: 36rpx;
    font-weight: bold;
    color: #ffffff;
  }
  
  .app-desc {
    display: block;
    margin-top: 16rpx;
    font-size: 28rpx;
    color: rgba(255, 255, 255, 0.8);
  }
}

.form-section {
  background: #ffffff;
  border-radius: 40rpx 40rpx 0 0;
  padding: 60rpx 40rpx;
  min-height: calc(100vh - 400rpx);
}

.mode-tabs {
  display: flex;
  margin-bottom: 40rpx;
  background: #f5f5f5;
  border-radius: 12rpx;
  padding: 8rpx;
  
  .tab-item {
    flex: 1;
    text-align: center;
    padding: 20rpx;
    border-radius: 8rpx;
    font-size: 32rpx;
    font-weight: bold;
    color: #666;
    transition: all 0.3s;
    
    &.active {
      background: #4facfe;
      color: #fff;
    }
  }
}

.login-type-tabs {
  display: flex;
  margin-bottom: 30rpx;
  background: #f8f9fa;
  border-radius: 8rpx;
  padding: 6rpx;
  
  .type-tab {
    flex: 1;
    text-align: center;
    padding: 16rpx;
    border-radius: 6rpx;
    font-size: 28rpx;
    color: #666;
    transition: all 0.3s;
    
    &.active {
      background: #fff;
      color: #4facfe;
      box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
    }
  }
}

.code-input-wrapper {
  display: flex;
  align-items: center;
  width: 100%;
}

.forgot-password {
  text-align: center;
  margin-top: 30rpx;
  
  text {
    color: #4facfe;
    font-size: 28rpx;
    text-decoration: underline;
  }
}

// 表单项样式调整
:deep(.u-form-item) {
  margin-bottom: 30rpx;
}

:deep(.u-form-item__label) {
  font-size: 30rpx;
  color: #333;
  font-weight: 500;
}

:deep(.u-input__input) {
  font-size: 30rpx;
}
</style>