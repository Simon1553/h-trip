<template>
  <div class="app">
    <!-- <tab-bar v-if="!route.meta.hideTabBar"/> -->
     <!-- home匹配的是name属性 -->
     <router-view v-slot="props">
      <keep-alive include="home">
        <component :is="props.Component"></component>
      </keep-alive>
     </router-view>
    <tab-bar v-show="!route.meta.hideTabBar"/>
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
