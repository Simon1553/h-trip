<template>
  <div class="favor-list">
    <div class="list">
      列表数据
    </div>
  </div>
</template>

<script setup>

// 定义props
defineProps({
  favorlist: {
    type: Array,
    default: () => []
  }
})

</script>

<style lang="less" scoped>

</style>