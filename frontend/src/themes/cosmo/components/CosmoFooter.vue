<!--
  [INPUT]: 依赖 @/stores/site 的站点设置；依赖 @/content 的 PROFILE.resumeUrl
  [OUTPUT]: CosmoFooter 组件
  [POS]: themes/cosmo/components 的页脚，由 CosmoLayout 挂载。左侧导航，右侧联系方式。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<script setup lang="ts">
import { localize as t } from '@/content/language'
import { computed } from 'vue'
import { useSiteStore } from '@/stores/site'
import { PROFILE } from '@/content'

const site = useSiteStore()
const settings = computed(() => site.settings)
</script>

<template>
  <footer class="cz-foot">
    <div class="cz-foot__main">
      <nav :aria-label="t('页脚导航', 'Footer navigation')">
        <RouterLink to="/projects">{{ t('全部作品', 'All projects') }}</RouterLink>
        <RouterLink to="/about">{{ t('关于我', 'About me') }}</RouterLink>
        <a :href="PROFILE.resumeUrl" target="_blank" rel="noopener">{{ t('简历 PDF', 'Résumé (Chinese PDF)') }}</a>
        <a v-if="settings.github_url" :href="settings.github_url" target="_blank" rel="noopener">GitHub</a>
      </nav>
    </div>
    <div v-if="settings.email" class="cz-foot__contact">
      <strong>{{ t('联系我', 'Contact') }}</strong>
      <a :href="`mailto:${settings.email}`">{{ settings.email }}</a>
    </div>
  </footer>
</template>
