<template>
    <view>
      <u-form :model="formData">
        <u-form-item label="用户名">
          <u-input v-model="formData.username" placeholder="请输入用户名"></u-input>
        </u-form-item>
        <u-form-item label="密码">
          <u-input v-model="formData.password" placeholder="请输入密码"></u-input>
        </u-form-item>
      </u-form>
      <u-button @click="login">登录</u-button>
    </view>
</template>

<script setup lang="ts">
import { useUserStore } from '@/store';
import { reactive } from 'vue';
const userStore = useUserStore()
const formData = reactive({
  username: 'admin',
  password: 'admin123'
})

const login = ()=>{
  userStore.login(formData)
}
</script>

<style lang="scss" scoped>
</style>