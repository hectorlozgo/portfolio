// Next genera automáticamente fichero robots.txt
export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/'
    },
    sitemap: 'https://hectorlozgo.dev/sitemap.xml'
  }
}
