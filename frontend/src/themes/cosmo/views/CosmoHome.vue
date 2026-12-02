<!--
  [INPUT]: 依赖 @/content 的 HOME、PROFILE、WRITING；依赖 @/api/public 的 publicApi；
           依赖 ../components/WorkList、CosmoContacts、CompanyLogo；依赖 @/composables/useMeta、@/stores/site
  [OUTPUT]: CosmoHome 页面组件（路由 /）
  [POS]: themes/cosmo/views 的首页，整站唯一的「个人主页」。
         结构是一条自上而下的文档流：首屏一句话 → 关键数字 → 关于 → 经历 → 写作 → 作品 → 联系。
         经历条目读 PROFILE.experience 并渲染公司 logo；写作条目读 WRITING（外链卡片，无本站正文）；
         作品取 featured，数量由 SITE.settings.featured_project_count 决定；关键数字里「公开作品数」按实时总数填入。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { HOME as zhHome, PROFILE as zhProfile, WRITING as zhWriting } from '@/content'
import { EN_HOME, EN_PROFILE, EN_WRITING } from '@/content/englishProfile'
import { localize as t } from '@/content/language'
import { publicApi } from '@/api/public'
import type { Project } from '@/types'
import { useMeta } from '@/composables/useMeta'
import { useSiteStore } from '@/stores/site'
import WorkList from '../components/WorkList.vue'
import CosmoContacts from '../components/CosmoContacts.vue'
import CompanyLogo from '../components/CompanyLogo.vue'

const HOME = computed(() => t(zhHome, EN_HOME))
const PROFILE = computed(() => t(zhProfile, EN_PROFILE))
const WRITING = computed(() => t(zhWriting, EN_WRITING))
const site = useSiteStore()
const featured = ref<Project[]>([])
const total = ref(0)

onMounted(async () => {
  const [picked, all] = await Promise.all([
    publicApi.projects({ featured: true, page_size: Number(site.settings.featured_project_count) || 5 }),
    publicApi.projects({ page_size: 1 }),
  ])
  featured.value = picked.items
  total.value = all.pagination.total
})

/** key='works' 的数字由公开作品总数实时填入，避免手写数字过期 */
const stats = computed(() => HOME.value.stats.map((item) => (
  item.key === 'works' ? { ...item, value: total.value ? String(total.value) : '—' } : item
)))

useMeta({
  title: () => String(site.settings.default_seo_title || site.settings.site_name || '个人主页'),
  description: () => String(site.settings.default_seo_description || site.settings.bio || ''),
})
</script>

<template>
  <div class="cz-home">
    <!-- 首屏 -->
    <section class="cz-hero">
      <div class="cz-hero__horse" aria-hidden="true"></div>
      <p class="cz-eyebrow">{{ HOME.hero.eyebrow }}</p>
      <h1 class="cz-heading cz-hero__title">{{ HOME.hero.name }}</h1>
      <p class="cz-hero__intro">{{ HOME.hero.intro }}</p>
      <p class="cz-hero__note cz-mono">{{ HOME.hero.note }}</p>
      <div class="cz-hero__actions">
        <a class="cz-cta" :href="PROFILE.resumeUrl" download>{{ HOME.hero.primary }}</a>
        <a class="cz-ghost" href="#experience">{{ HOME.hero.secondary }}</a>
      </div>
    </section>

    <!-- 关键数字 -->
    <section class="cz-stats">
      <div v-for="item in stats" :key="item.label" class="cz-stat">
        <strong class="cz-heading">{{ item.value }}</strong>
        <span>{{ item.label }}</span>
      </div>
    </section>

    <!-- 关于 -->
    <section id="about" class="cz-section">
      <h2 class="cz-heading cz-section__title">{{ HOME.about.title }}</h2>
      <div class="cz-about-body cz-section__body">
        <p v-for="line in HOME.about.body" :key="line">{{ line }}</p>
      </div>
    </section>

    <!-- 经历 -->
    <section id="experience" class="cz-section">
      <h2 class="cz-heading cz-section__title">{{ HOME.experience.title }}</h2>
      <p class="cz-section__lead">{{ HOME.experience.lead }}</p>
      <ol class="cz-exp cz-section__body">
        <li v-for="item in PROFILE.experience" :key="item.org">
          <div class="cz-exp__logo"><CompanyLogo :logo="item.logo" /></div>
          <div class="cz-exp__main">
            <div class="cz-exp__head">
              <strong>{{ item.org }}<small v-if="item.note" class="cz-exp__note">{{ item.note }}</small></strong>
              <time class="cz-mono">{{ item.period }}</time>
            </div>
            <p class="cz-exp__role">{{ item.role }}</p>
            <p class="cz-exp__summary">{{ item.summary }}</p>
          </div>
        </li>
      </ol>
      <RouterLink class="cz-more cz-section__more" to="/about">{{ HOME.experience.more }} →</RouterLink>
    </section>

    <!-- 写作 -->
    <section id="writing" class="cz-section">
      <h2 class="cz-heading cz-section__title">{{ HOME.writing.title }}</h2>
      <p class="cz-section__lead">{{ HOME.writing.lead }}</p>
      <ul v-if="WRITING.length" class="cz-writing cz-section__body">
        <li v-for="item in WRITING" :key="item.url">
          <a :href="item.url" target="_blank" rel="noopener">
            <span class="cz-writing__top">
              <time class="cz-mono">{{ item.date }}</time>
              <span class="cz-mono cz-writing__src">{{ item.source }} ↗</span>
            </span>
            <strong class="cz-writing__title">{{ item.title }}</strong>
            <span class="cz-writing__summary">{{ item.summary }}</span>
          </a>
        </li>
      </ul>
    </section>

    <!-- 作品 -->
    <section id="works" class="cz-section">
      <h2 class="cz-heading cz-section__title">{{ HOME.works.title }}</h2>
      <p class="cz-section__lead">{{ HOME.works.lead }}</p>
      <WorkList :projects="featured" />
      <RouterLink class="cz-more cz-section__more" to="/projects">{{ HOME.works.all }} ({{ total }}) →</RouterLink>
    </section>

    <!-- 联系 -->
    <section id="contact" class="cz-section cz-section--contact">
      <h2 class="cz-heading cz-section__title">{{ HOME.contact.title }}</h2>
      <p class="cz-section__lead">{{ HOME.contact.lead }}</p>
      <CosmoContacts />
    </section>
  </div>
</template>
