<template>
    <view>
        <u-button type="primary" @click="toLogin">登录</u-button>
    </view>
</template>

<script setup lang="ts">
const toLogin = () => {
  uni.navigateTo({
    url: '/pages/login/index'
  })
}
</script>

<style lang="scss" scoped>
</style>