// export const getAssetURL = (image) => {
//   // 参数一: 相对路径
//   // 参数二: 当前路径的URL
//   return new URL(`../assets/img/${image}`, import.meta.url).href

// }

export const getAssetURL = (image) => {
  const path = `../assets/img/${image}`
  const url = new URL(path, import.meta.url).href
  return url
}