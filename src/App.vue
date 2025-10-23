<template>
  <div class="app">
    <router-view/>
    <!-- <tab-bar v-if="!route.meta.hideTabBar"/> -->
    <tab-bar v-if="!route.meta.hideTabBar"/>
    <loading />
    <!-- <tab-bar/> -->
  </div>
</template>

<script setup>

  import TabBar from "@/components/tab-bar/tab-bar.vue"
  import Loading from "@/components/loading/loading.vue";
  import {useRoute} from "vue-router";

  const route = useRoute()

  // import TabBar from "@/components/tab-bar/tab-bar_01.vue";

</script>

<style scoped>

</style>
