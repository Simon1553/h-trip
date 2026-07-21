<template>
  <div class="favor">
    <div class="top">
      <div class="nav-bar bottom-gray-line">
        <div class="left">
          <div name="left" @click="goHome">
            <span>＜</span>
            <span>旅途</span>
          </div>
        </div>
        <div class="center">
          <van-tabs v-model:active="tabActive" type="card" @change="changeTab">
              <van-tab title="我的收藏"></van-tab>
              <van-tab title="浏览历史"></van-tab>
          </van-tabs>
        </div>
        <div class="right">
          <slot name="right">
            <van-icon name="wap-nav" size="25" />
          </slot>
        </div>
      </div>
      
      <div class="houses">
        <van-tabs v-model:active="CategoryTabs">
          <van-tab title="房屋"></van-tab>
          <van-tab title="房东"></van-tab>
        </van-tabs>
      </div>
    </div>
    <favor-list/>
    <div class="content">
      <div class="list">
        <!-- <favor-list /> -->
        <template v-for="item in 100" :key="item">
          <!-- <div>列表数据{{ item }}</div> -->
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import {useRouter} from 'vue-router'
import {computed, ref} from 'vue'
// import hyRequest from "@/services/request/index"
import {getFavorList} from '@/services'


const router = useRouter()




// 返回到首页
const goHome = () => {
  router.push('/')
}


// 网络请求:请求我的收藏
const favorlist = ref({})
getFavorList().then(res => {
  favorlist.value = res.data
})

// 获取选中标签后的数据

const currentItem = computed(() => favorlist.value[tabActive.value])


// 房屋/房东的切换
const CategoryTabs = ref()

// const FavorList = computed(()=>{

//   // 我的收藏
//   // if(tabActive.value === 0){

//   //   if(typeActive.value === 0){
//   //     return FavorList.value
//   //   }

//   //   // if(typeActive.value === 1){
//   //   //   return FavorList.value
//   //   // }

//   // }


//   // // 浏览历史
//   // if(tabActive.value === 1){

//   //   if(typeActive.value === 0){
//   //     return historyHouseList.value
//   //   }

//   //   if(typeActive.value === 1){
//   //     return historyLandlordList.value
//   //   }

//   // }

// })


</script>

<style lang="less" scoped>
.favor {
  // 局部滚动
  .content {
    height: calc(100vh - 94px);
    overflow: auto;
  }
}


.nav-bar {
  height:50px;
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:0 15px;
  color: var(--primary-color);
}

/* 左右固定宽度 */
.left .right {
  width:60px;
}

:deep(.van-tab--active) {
  font-weight: normal;
}



</style>
