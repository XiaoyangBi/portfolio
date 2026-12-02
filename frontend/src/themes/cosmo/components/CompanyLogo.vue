<!--
  [INPUT]: props.logo 与主题内的公司图标。
  [OUTPUT]: 首页和关于页共用的经历图标，旁边的公司名提供无障碍标签。
  [POS]: Vite 管理图片 URL，支持项目子路径部署。
  图标来源
  Eazo https://eazo.ai/favicon.ico?v=2
  MetaGPT https://github.com/FoundationAgents/MetaGPT/blob/main/docs/resources/MetaGPT-new-log.png
  微信支付 https://github.com/wechatpay-apiv3
  腾讯云 https://www.tencent.com/wp-content/uploads/2022/12/cloud.svg
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<script setup lang="ts">
import { Building2 } from 'lucide-vue-next'
import eazo from '../assets/eazo.png'
import metagpt from '../assets/metagpt.png'
import wechatPay from '../assets/wechat-pay.png'
import tencentCloud from '../assets/tencent-cloud.svg'

defineProps<{ logo: string }>()
const icons: Readonly<Record<string, string | undefined>> = {
  eazo,
  metagpt,
  'wechat-pay': wechatPay,
  'tencent-cloud': tencentCloud,
}
</script>

<template>
  <img v-if="icons[logo]" class="cz-logo" :src="icons[logo]" alt="" width="36" height="36" />
  <Building2 v-else class="cz-logo" aria-hidden="true" />
</template>
