<template>
  <div class="home" >
    <home-nav-bar/>
    <div class="banner">
      <img src="@/assets/img/home/banner.webp" alt="">
    </div>
    <!-- <home-search-box :hot-suggests="hotSuggests"/> -->
    <home-search-box />
    <home-categories />
    <div class="search-bar" v-if="inShowSearchBar">
      <search-bar :start-date="'09.19'" :end-date="'09.20'" />
    </div>
    <home-content />
    <!-- <button @click="moreBtnClick">加载更多</button> -->
  </div>
</template>

<!-- <script>
  export default {name: "home"}
</script> -->

<script setup>
import {ref, watch} from 'vue'
import useHomeStore from '@/stores/modules/home'
import HomeNavBar from './cpns/home-nav-bar.vue'
import HomeSearchBox from './cpns/home-search-box.vue'
import HomeCategories from './cpns/home-categories.vue'
import HomeContent from './cpns/home-content.vue'
import SearchBar from '@/components/search-bar/search-bar.vue'

import useScroll from '@/hooks/useScroll'
import { computed } from 'vue'


// import hyRequest from '@/services/request/index'

// 发送网络请求
const homeStore = useHomeStore() 
homeStore.fetchHotSuggestData()
homeStore.fetchCategoriesData()
// let currentPage = 1
homeStore.fetchHouselistData()
// 1.热门建议
// const hotSuggests = ref([])
// hyRequest.get({
//   url: '/home/hotSuggests'
// }).then(res => {
//   hotSuggests.value = res.data
// })
// 2.热门建议
// const categories = ref([])
// hyRequest.get({
//   url: '/home/categories'
// }).then(res => {
//   categories.value = res.data
// })


// 默认加载更多
// const moreBtnClick = () => {
//   console.log("加载更多数据")
//   // currentPage++
//   homeStore.fetchHouselistData()
// }

// 监听window窗口的滚动
// 1.当我们离开页面时,我们移除监听
// 2.如果别的页面也进行类似的监听,会编写重复代码
// const scrollListenerHandler = () => {
//   const clientHeight = document.documentElement.clientHeight
//   const scrollTop = document.documentElement.scrollTop
//   const scrollHeight = document.documentElement.scrollHeight
//   if (clientHeight + scrollTop >= scrollHeight) {
//     homeStore.fetchHouselistData()
//   }
// }
// onMounted(() => {
//   window.addEventListener("scroll", scrollListenerHandler)
// })

// onUnmounted(() => {
//   window.removeEventListener("scroll", scrollListenerHandler)
// })

// useScroll(() => {
//   homeStore.fetchHouselistData()
// })

// 监听滚动到底部
// const homeRef = ref(null)
const {isReachBottom, scrollTop} = useScroll()
watch(isReachBottom, (newValue) => {
  if (newValue) {
    homeStore.fetchHouselistData().then(() => {
      isReachBottom.value = false
    })
  }
})

// 搜索框显示的控制
// const inShowSearchBar = ref(false)
// watch(scrollTop, (newTop) => {
//   inShowSearchBar.value = newTop > 100
// })
// 定义的可响应式数据,依赖另外一个可响应式的数据,那么可以使用计算函数(computed)
const inShowSearchBar = computed(() => {
  return scrollTop.value > 350
})

  
</script>

<style lang="less" scoped>
  .home {
    // height: 100vh;
    // overflow: auto;
    // box-sizing: border-box;
    padding-bottom: 60px;
  }

  .banner {
    img {
      width: 100%;
    }
  }

  .search-bar {
    position: fixed;
    z-index: 9;
    top: 0;
    left: 0;
    right: 0;
    height: 45px;
    padding: 16px 16px 10px;
    background-color: #fff;
  }

  
</style>

