import type { LicenseConfig, ProfileConfig, SiteConfig } from './types/config'

export const siteConfig: SiteConfig = {
  title: 'Ryota Sasazawa',
  subtitle: 'Software Engineer Profile',
  lang: 'ja',
}

export const profileConfig: ProfileConfig = {
  name: 'Ryota Sasazawa',
  handle: 'sasamuku',
  links: [
    {
      name: 'Twitter',
      url: 'https://x.com/sasamuku',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/sasamuku',
    },
  ],
}

export const licenseConfig: LicenseConfig = {
  enable: false,
  name: 'CC BY-NC-SA 4.0',
  url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
}
