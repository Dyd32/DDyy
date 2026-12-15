import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// Nếu có DEEPL_API_KEY trong file .env, Vite sẽ làm "proxy" để gọi DeepL
// từ server (key không bị lộ ra trình duyệt).
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const key = env.DEEPL_API_KEY || ''
  const host = key.endsWith(':fx') ? 'https://api-free.deepl.com' : 'https://api.deepl.com'
  const deeplProxy = {
    '/api/deepl': {
      target: host,
      changeOrigin: true,
      rewrite: (p) => p.replace(/^\/api\/deepl/, '/v2/translate'),
      headers: { Authorization: `DeepL-Auth-Key ${key}` },
    },
  }
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Biến web thành app cài được (PWA): có icon, mở toàn màn hình, chạy được một phần khi mất mạng
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
        manifest: {
          name: 'LingoMix – Học Anh & Trung',
          short_name: 'LingoMix',
          description: 'Lộ trình TOEIC, HSK, thẻ ôn tập, nghe chép, luyện thi',
          lang: 'vi',
          start_url: '/',
          display: 'standalone',
          background_color: '#14161c',
          theme_color: '#14161c',
          icons: [
            { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
            { src: 'icon-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,svg,png}'],
          maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
          runtimeCaching: [
            { urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/, handler: 'CacheFirst', options: { cacheName: 'fonts', expiration: { maxEntries: 30, maxAgeSeconds: 31536000 } } },
            { urlPattern: /^https:\/\/images\.pexels\.com\/.*/, handler: 'CacheFirst', options: { cacheName: 'photos', expiration: { maxEntries: 60, maxAgeSeconds: 2592000 } } },
            { urlPattern: /^https:\/\/cdn\.jsdelivr\.net\/npm\/hanzi-writer-data.*/, handler: 'CacheFirst', options: { cacheName: 'hanzi', expiration: { maxEntries: 500, maxAgeSeconds: 31536000 } } },
          ],
        },
      }),
    ],
    server: { port: 5173, open: true, proxy: key ? deeplProxy : undefined },
    preview: { proxy: key ? deeplProxy : undefined },
    build: { chunkSizeWarningLimit: 1500 },
    define: { __HAS_DEEPL__: JSON.stringify(!!key) },
  }
})
