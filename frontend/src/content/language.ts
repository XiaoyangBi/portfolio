import { ref } from 'vue'
import { readPreference, writePreference } from '@/utils/storage'

type PortfolioLanguage = 'zh-CN' | 'en'
const preferenceKey = 'portfolio_static_language'
export const portfolioLanguage = ref<PortfolioLanguage>(
  import.meta.env.VITE_DATA_SOURCE !== 'api' && readPreference(preferenceKey) === 'en' ? 'en' : 'zh-CN',
)

export function setPortfolioLanguage(language: PortfolioLanguage) {
  portfolioLanguage.value = language
  writePreference(preferenceKey, language)
}

export function localize<Z, E>(zh: Z, en: E): Z | E {
  return portfolioLanguage.value === 'en' ? en : zh
}
