<!--
  [INPUT]: 依赖 @/composables/useMeta
  [OUTPUT]: CosmoNotFound 页面组件（cosmo 路由的 catch-all）
  [POS]: themes/cosmo/views 的 404。与 CosmoCase 的「作品不存在」共用 .cz-empty 版式。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<script setup lang="ts">
import { localize as t } from '@/content/language'
import { useMeta } from '@/composables/useMeta'

useMeta({ title: () => t('页面不存在', 'Page not found'), description: '' })
</script>

<template>
  <section class="cz-doc cz-empty">
    <p class="cz-eyebrow">404</p>
    <h1 class="cz-heading">{{ t('这里什么也没有。', 'Page not found.') }}</h1>
    <RouterLink class="cz-more" to="/">{{ t('回到首页', 'Back to home') }}</RouterLink>
  </section>
</template>
