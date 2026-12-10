export type SiteConfig = {
  title: string
  subtitle: string
  lang: string
}

export type ProfileConfig = {
  handle: string
  name: string
  links: {
    name: string
    url: string
  }[]
}

export type LicenseConfig = {
  enable: boolean
  name: string
  url: string
}
