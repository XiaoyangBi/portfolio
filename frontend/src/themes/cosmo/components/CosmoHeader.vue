<!--
  [INPUT]: 依赖 vue-router 的 useRoute；依赖 @/stores/site 的站点设置；依赖 @/content 的 PROFILE.resumeUrl
  [OUTPUT]: CosmoHeader 组件（固定页眉）
  [POS]: themes/cosmo/components 的导航层，由 CosmoLayout 挂载。
         页首保持透明，滚动后使用当前主题的渐变底。
         语言和配色控件在页面底部也可访问。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useSiteStore } from '@/stores/site'
import { PROFILE } from '@/content'
import { IS_STATIC } from '@/api/public'
import { localize, portfolioLanguage, setPortfolioLanguage } from '@/content/language'
import { useTheme } from '@/stores/theme'
import { Moon, Sun } from 'lucide-vue-next'

const site = useSiteStore()
const { resolved, setTheme } = useTheme()
const themeLabel = computed(() => resolved.value === 'dark' ? localize('切换到浅色', 'Use light theme') : localize('切换到深色', 'Use dark theme'))
const scrolled = ref(false)
const mail = computed(() => (site.settings.email ? `mailto:${site.settings.email}` : '/about'))

function sync() {
  scrolled.value = window.scrollY > 12
}
onMounted(() => { sync(); window.addEventListener('scroll', sync, { passive: true }); window.addEventListener('resize', sync, { passive: true }) })
onBeforeUnmount(() => { window.removeEventListener('scroll', sync); window.removeEventListener('resize', sync) })
</script>

<template>
  <header class="cz-top" :class="{ 'is-solid': scrolled }">
    <nav :aria-label="localize('主导航', 'Main navigation')">
      <RouterLink class="cz-top__keep" to="/">{{ localize('首页', 'Home') }}</RouterLink>
      <RouterLink class="cz-top__keep" to="/projects">{{ localize('作品', 'Projects') }}</RouterLink>
      <RouterLink to="/about">{{ localize('关于', 'About') }}</RouterLink>
      <a :href="PROFILE.resumeUrl" target="_blank" rel="noopener">{{ localize('简历', 'Résumé') }}</a>
      <a class="cz-top__contact cz-top__keep" :href="mail">{{ localize('联系', 'Contact') }}</a>
    </nav>
    <div class="cz-preferences">
      <button v-if="IS_STATIC" type="button" :lang="localize('en', 'zh-CN')" :aria-label="localize('Switch to English', '切换到中文')" @click="setPortfolioLanguage(portfolioLanguage === 'en' ? 'zh-CN' : 'en')">{{ localize('EN', '中文') }}</button>
      <button type="button" :aria-label="themeLabel" :title="themeLabel" @click="setTheme(resolved === 'dark' ? 'light' : 'dark', $event)">
        <Sun v-if="resolved === 'dark'" :size="17" aria-hidden="true" /><Moon v-else :size="17" aria-hidden="true" />
      </button>
    </div>
  </header>
</template>
