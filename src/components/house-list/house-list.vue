<template>
  <div class="house-list">
    <div class="house-item" @click="itemClick('/favor')">
      <span class="text">我的收藏</span>
    </div>
    <div class="house-item">
      <span class="text">浏览历史</span>
    </div>
  </div>
</template>

<script setup>
const houselistData = [
    {
      text: "我的收藏",
      path: "/home"
    },
    {
      text: "浏览历史",
      path: "/favor"
    }
  ]
</script>

<style lang="less" scoped>

</style>