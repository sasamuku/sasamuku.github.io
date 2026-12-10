import { siteConfig } from '../config'

export const uncategorizedLabel = /^ja(?:[-_]|$)/i.test(siteConfig.lang)
  ? 'カテゴリなし'
  : 'Uncategorized'
