import {onDeactivated,ref, onMounted, onUnmounted} from 'vue';
import {throttle} from 'underscore'

// console.log(throttle)


// export default function useScroll(reachBottomCB) {
//   const scrollListenerHandler = () => {
//     const clientHeight = document.documentElement.clientHeight
//     const scrollTop = document.documentElement.scrollTop
//     const scrollHeight = document.documentElement.scrollHeight
//     if (clientHeight + scrollTop >= scrollHeight) {
//       homeStore.fetchHouselistData()
//     }
//     }
//     onMounted(() => {
//       window.addEventListener("scroll", scrollListenerHandler)
//     })

//   onUnmounted(() => {
//     window.removeEventListener("scroll", scrollListenerHandler)
//   })
// }

// 防抖/节流
export default function useScroll(elRef) {
  let el = window
  const isReachBottom = ref(false)

  const clientHeight = ref(0)
  const scrollTop = ref(0)
  const scrollHeight = ref(0)

  const scrollListenerHandler = throttle(() => {
    if (el === window) {
      clientHeight.value = document.documentElement.clientHeight
      scrollTop.value = document.documentElement.scrollTop
      scrollHeight.value = document.documentElement.scrollHeight
    } else {
      clientHeight.value = el.clientHeight
      scrollTop.value = el.scrollTop
      scrollHeight.value = el.scrollHeight
    }
    // console.log("监听到滚动~")
    if (clientHeight.value + scrollTop.value >=  scrollHeight.value) {
      // console.log("滚动到底部了")
      isReachBottom.value = true
    }
  }, 100)

  onMounted(() => {
    if (elRef) el = elRef.value
    el.addEventListener("scroll", scrollListenerHandler)
  })

  onUnmounted(() => {
    el.removeEventListener("scroll", scrollListenerHandler)
  })

  return {isReachBottom, clientHeight, scrollTop, scrollHeight}
}