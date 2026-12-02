<!--
  [INPUT]: 依赖 ./index 的主题样式；依赖 ./components 的 CosmoHeader、CosmoFooter；依赖 @/stores/site 的公开数据
  [OUTPUT]: CosmoLayout 组件（公开端外壳）
  [POS]: themes/cosmo 的根布局，router 把全部公开路由挂在它下面。
         它负责两件事：声明 data-surface='cosmo' 让主题样式生效；渲染固定页眉、主区与页脚。
         它不再挂载夜幕层与星空画布，也不再安装自定义惯性滚动——浏览体验交给浏览器原生滚动。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, watch } from 'vue'
import { IS_STATIC } from '@/api/public'
import { localize, portfolioLanguage } from '@/content/language'
import './index'
import CosmoHeader from './components/CosmoHeader.vue'
import CosmoFooter from './components/CosmoFooter.vue'
import { useSiteStore } from '@/stores/site'

const site = useSiteStore()

if (IS_STATIC) watch(portfolioLanguage, (language, previous) => {
  document.documentElement.lang = language
  const skip = document.querySelector<HTMLAnchorElement>('.skip-link')
  if (skip) skip.textContent = localize('跳到正文', 'Skip to content')
  if (previous) void site.load(true).catch(() => undefined)
}, { immediate: true })

onMounted(() => {
  document.documentElement.dataset.surface = 'cosmo'
  site.load().catch(() => undefined)
})
onBeforeUnmount(() => {
  delete document.documentElement.dataset.surface
})
</script>

<template>
  <div class="cz-shell">
    <CosmoHeader />
    <main id="main-content" class="cz-main">
      <RouterView v-slot="{ Component, route }">
        <component :is="Component" :key="route.path + portfolioLanguage" />
      </RouterView>
    </main>
    <CosmoFooter />
  </div>
</template>
